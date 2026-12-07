"use server";

import { revalidatePath } from "next/cache";
import { banco } from "@/plataforma/banco";
import { atualizarPerfil, CORES, trocarSenha, type Cor } from "@/plataforma/conta";
import { exigirAluno } from "@/plataforma/dal";
import { criarSessao } from "@/plataforma/sessao";

export type EstadoPerfil = { ok: boolean; mensagem?: string };

/** Salva nome, cor do avatar e meta semanal. */
export async function salvarPerfil(_estado: EstadoPerfil, formData: FormData): Promise<EstadoPerfil> {
  const aluno = await exigirAluno();
  const nome = formData.get("nome");
  const cor = formData.get("cor");
  const meta = Number(formData.get("meta"));

  try {
    atualizarPerfil(aluno.id, {
      nome: typeof nome === "string" ? nome : undefined,
      cor: CORES.includes(cor as Cor) ? (cor as Cor) : undefined,
      metaSemanal: Number.isInteger(meta) ? meta : undefined,
    });
  } catch (erro) {
    return { ok: false, mensagem: erro instanceof Error ? erro.message : "Não deu para salvar." };
  }

  revalidatePath("/painel", "layout");
  return { ok: true, mensagem: "Perfil salvo!" };
}

/** Troca a senha e desconecta os outros aparelhos (este continua conectado). */
export async function trocarSenhaAcao(_estado: EstadoPerfil, formData: FormData): Promise<EstadoPerfil> {
  const aluno = await exigirAluno();
  const atual = formData.get("atual");
  const nova = formData.get("nova");
  const confirmacao = formData.get("confirmacao");
  if (typeof atual !== "string" || typeof nova !== "string" || typeof confirmacao !== "string") {
    return { ok: false, mensagem: "Preencha os três campos." };
  }
  if (nova !== confirmacao) return { ok: false, mensagem: "A nova senha e a confirmação não estão iguais." };

  try {
    trocarSenha(aluno.id, atual, nova);
  } catch (erro) {
    return { ok: false, mensagem: erro instanceof Error ? erro.message : "Não deu para trocar a senha." };
  }

  // Apaga todas as sessões (outros aparelhos) e abre uma nova para quem está aqui.
  banco().prepare("DELETE FROM sessoes WHERE aluno_id = ?").run(aluno.id);
  await criarSessao(aluno.id);
  return { ok: true, mensagem: "Senha trocada! Os outros aparelhos foram desconectados." };
}
