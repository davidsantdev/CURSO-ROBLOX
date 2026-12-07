"use server";

import { revalidatePath } from "next/cache";
import { after } from "next/server";
import { gerarNovoLink, liberarAcesso, normalizarEmail, reativarAcesso, revogarAcesso } from "@/plataforma/acesso";
import { marcarResolvido, responderPedido } from "@/plataforma/ajuda";
import { exigirAdmin } from "@/plataforma/dal";
import { enfileirarEmail, provedorDeEmail, reabrirEmail } from "@/plataforma/emails";
import { enviarEmailsAgora } from "@/plataforma/integracoes";

export type EstadoLink = { ok: boolean; mensagem?: string; link?: string; nome?: string };
export type EstadoSimples = { ok: boolean; mensagem?: string };

function atualizarTelas() {
  revalidatePath("/admin", "layout");
  revalidatePath("/painel", "layout");
}

function idValido(valor: unknown): number | null {
  const id = Number(valor);
  return Number.isInteger(id) && id > 0 ? id : null;
}

/** Libera o acesso de um aluno (ou reativa) e devolve o link de convite para mandar a ele. */
export async function liberarAcessoAdmin(_estado: EstadoLink, formData: FormData): Promise<EstadoLink> {
  await exigirAdmin();
  const email = formData.get("email");
  const nome = formData.get("nome");
  if (typeof email !== "string" || typeof nome !== "string") return { ok: false, mensagem: "Preencha o e-mail e o nome." };

  try {
    const { link, novo } = liberarAcesso({ email, nome });
    atualizarTelas();
    return {
      ok: true,
      link,
      nome: nome.trim(),
      mensagem: novo
        ? `Acesso liberado para ${normalizarEmail(email)}.`
        : `${normalizarEmail(email)} já tinha conta: o acesso está ativo e geramos um link novo.`,
    };
  } catch (erro) {
    return { ok: false, mensagem: erro instanceof Error ? erro.message : "Não deu para liberar o acesso." };
  }
}

/** Gera um link novo para o aluno (primeiro acesso ou troca de senha). O anterior para de valer. */
export async function gerarLinkAdmin(alunoId: number): Promise<{ ok: boolean; link?: string; mensagem?: string }> {
  await exigirAdmin();
  const id = idValido(alunoId);
  if (!id) return { ok: false, mensagem: "Aluno inválido." };
  try {
    const link = gerarNovoLink(id);
    atualizarTelas();
    return { ok: true, link };
  } catch (erro) {
    return { ok: false, mensagem: erro instanceof Error ? erro.message : "Não deu para gerar o link." };
  }
}

/** Revoga o acesso: o aluno sai de todos os aparelhos e não consegue entrar. */
export async function revogarAcessoAdmin(alunoId: number): Promise<EstadoSimples> {
  const admin = await exigirAdmin();
  const id = idValido(alunoId);
  if (!id) return { ok: false, mensagem: "Aluno inválido." };
  if (id === admin.id) return { ok: false, mensagem: "Você não pode revogar o seu próprio acesso." };
  try {
    revogarAcesso(id);
  } catch (erro) {
    return { ok: false, mensagem: erro instanceof Error ? erro.message : "Não deu para revogar." };
  }
  atualizarTelas();
  return { ok: true, mensagem: "Acesso revogado." };
}

/** Devolve o acesso a um aluno revogado (a senha dele continua a mesma). */
export async function reativarAcessoAdmin(alunoId: number): Promise<EstadoSimples> {
  await exigirAdmin();
  const id = idValido(alunoId);
  if (!id) return { ok: false, mensagem: "Aluno inválido." };
  try {
    reativarAcesso(id);
  } catch (erro) {
    return { ok: false, mensagem: erro instanceof Error ? erro.message : "Não deu para reativar." };
  }
  atualizarTelas();
  return { ok: true, mensagem: "Acesso reativado." };
}

/** Responde um pedido de ajuda. O aluno recebe um aviso no sino. */
export async function responderPedidoAdmin(_estado: EstadoSimples, formData: FormData): Promise<EstadoSimples> {
  await exigirAdmin();
  const id = idValido(formData.get("pedido"));
  const resposta = formData.get("resposta");
  if (!id || typeof resposta !== "string") return { ok: false, mensagem: "Escreva a resposta." };
  try {
    responderPedido(id, resposta);
  } catch (erro) {
    return { ok: false, mensagem: erro instanceof Error ? erro.message : "Não deu para enviar a resposta." };
  }
  atualizarTelas();
  return { ok: true, mensagem: "Resposta enviada!" };
}

/** Marca um pedido como resolvido (pelo admin). */
export async function resolverPedidoAdmin(formData: FormData): Promise<void> {
  await exigirAdmin();
  const id = idValido(formData.get("pedido"));
  if (!id) return;
  try {
    marcarResolvido(id);
  } catch {
    return;
  }
  atualizarTelas();
}

const SEM_EMAIL = "O envio de e-mail não está configurado (veja a aba Vendas). Use “Gerar novo link” e mande pelo WhatsApp.";

/** Manda o e-mail de acesso de novo, com um link novo (os links anteriores continuam valendo). */
export async function reenviarAcessoAdmin(alunoId: number): Promise<EstadoSimples> {
  await exigirAdmin();
  const id = idValido(alunoId);
  if (!id) return { ok: false, mensagem: "Aluno inválido." };
  if (!provedorDeEmail()) return { ok: false, mensagem: SEM_EMAIL };
  try {
    enfileirarEmail(id, "acesso");
  } catch (erro) {
    return { ok: false, mensagem: erro instanceof Error ? erro.message : "Não deu para mandar o e-mail." };
  }
  after(enviarEmailsAgora);
  atualizarTelas();
  return { ok: true, mensagem: "E-mail na fila: ele sai em instantes." };
}

/** Tenta de novo um e-mail que falhou (depois de corrigir a configuração, por exemplo). */
export async function tentarEmailDeNovoAdmin(emailId: number): Promise<EstadoSimples> {
  await exigirAdmin();
  const id = idValido(emailId);
  if (!id) return { ok: false, mensagem: "E-mail inválido." };
  if (!provedorDeEmail()) return { ok: false, mensagem: SEM_EMAIL };
  try {
    reabrirEmail(id);
  } catch (erro) {
    return { ok: false, mensagem: erro instanceof Error ? erro.message : "Não deu para tentar de novo." };
  }
  after(enviarEmailsAgora);
  atualizarTelas();
  return { ok: true, mensagem: "Tentando de novo: atualize a página em instantes." };
}
