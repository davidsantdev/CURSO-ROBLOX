"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { site } from "@/conteudo";
import { aceitarConvite, normalizarEmail } from "@/plataforma/acesso";
import { alunoComAcessoPorEmail, entrarComSenha } from "@/plataforma/conta";
import { enfileirarEmail, provedorDeEmail } from "@/plataforma/emails";
import { enviarEmailsAgora } from "@/plataforma/integracoes";
import { podeTentar, registrarFalha } from "@/plataforma/limite";
import { validarSenhaNova } from "@/plataforma/senhas";
import { criarSessao, encerrarSessao } from "@/plataforma/sessao";

export type EstadoFormulario = { ok: boolean; mensagem?: string };

/**
 * Para onde ir depois de entrar. Só aceita caminhos internos: começa com "/" e não com "//"
 * nem "/\" (o navegador trataria esses como outro site).
 */
function destinoSeguro(valor: FormDataEntryValue | null): string {
  if (typeof valor !== "string" || !valor.startsWith("/") || valor.startsWith("//") || valor.startsWith("/\\")) {
    return "/painel";
  }
  return valor;
}

/** Entra com e-mail e senha. O limite de tentativas fica em entrarComSenha. */
export async function entrar(_estado: EstadoFormulario, formData: FormData): Promise<EstadoFormulario> {
  const email = formData.get("email");
  const senha = formData.get("senha");
  if (typeof email !== "string" || typeof senha !== "string" || !email.trim() || !senha) {
    return { ok: false, mensagem: "Preencha o e-mail e a senha." };
  }

  const resultado = entrarComSenha(email, senha);
  if ("erro" in resultado) return { ok: false, mensagem: resultado.erro };

  await criarSessao(resultado.alunoId);
  redirect(destinoSeguro(formData.get("de")));
}

/** Cria a senha a partir do link de convite (primeiro acesso ou troca de senha) e já entra. */
export async function criarSenhaDoConvite(_estado: EstadoFormulario, formData: FormData): Promise<EstadoFormulario> {
  const token = formData.get("token");
  const nome = formData.get("nome");
  const senha = formData.get("senha");
  const confirmacao = formData.get("confirmacao");
  if (
    typeof token !== "string" ||
    typeof nome !== "string" ||
    typeof senha !== "string" ||
    typeof confirmacao !== "string"
  ) {
    return { ok: false, mensagem: "Preencha todos os campos." };
  }
  if (senha !== confirmacao) return { ok: false, mensagem: "As duas senhas não estão iguais." };

  let alunoId: number;
  try {
    validarSenhaNova(senha);
    alunoId = aceitarConvite(token, { nome, senha });
  } catch (erro) {
    return { ok: false, mensagem: erro instanceof Error ? erro.message : "Não deu para criar a senha." };
  }

  await criarSessao(alunoId);
  redirect("/painel?bemvindo=1");
}

/** Sai da conta (apaga a sessão e o cookie) e volta para a tela de entrada. */
export async function sair(): Promise<void> {
  await encerrarSessao();
  redirect("/entrar");
}

const FORMATO_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const UMA_HORA_MS = 60 * 60_000;

/**
 * "Esqueci minha senha" e "não recebi o acesso": manda por e-mail um link para criar a senha.
 * A resposta é a mesma exista ou não a conta, para ninguém usar o formulário para descobrir
 * quem é aluno. Limite: 3 pedidos por hora por e-mail e 10 por hora por conexão.
 */
export async function pedirLinkDeAcesso(_estado: EstadoFormulario, formData: FormData): Promise<EstadoFormulario> {
  const valor = formData.get("email");
  const email = typeof valor === "string" ? normalizarEmail(valor) : "";
  if (!email) return { ok: false, mensagem: "Escreva o e-mail que você usou na compra." };
  if (email.length > 254 || !FORMATO_EMAIL.test(email)) {
    return { ok: false, mensagem: "Esse e-mail não parece válido. Confira se está escrito certinho." };
  }
  if (!provedorDeEmail()) {
    return { ok: false, mensagem: `Por enquanto, peça o link pelo e-mail ${site.emailContato}, com o e-mail que você usou na compra.` };
  }

  const conexao = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "sem-ip";
  const chaveEmail = `conta.pedirLink:${email}`;
  const chaveConexao = `conta.pedirLinkIp:${conexao}`;
  if (!podeTentar(chaveEmail, 3, UMA_HORA_MS) || !podeTentar(chaveConexao, 10, UMA_HORA_MS)) {
    return {
      ok: false,
      mensagem: "Você já pediu alguns links agora há pouco. Confira a caixa de entrada e o spam, ou tente de novo daqui a uma hora.",
    };
  }
  registrarFalha(chaveEmail);
  registrarFalha(chaveConexao);

  const alunoId = alunoComAcessoPorEmail(email);
  if (alunoId) {
    enfileirarEmail(alunoId, "novo-link");
    after(enviarEmailsAgora);
  }
  return {
    ok: true,
    mensagem: `Pronto! Se ${email} tiver acesso ao curso, o link chega em alguns minutos. Confira também o spam e a aba Promoções.`,
  };
}
