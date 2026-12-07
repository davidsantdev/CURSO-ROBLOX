"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { aulaPorId, aulaSeguinte } from "@/curso";
import { exigirAluno } from "@/plataforma/dal";
import { adicionarTempo, definirConclusao, registrarVisita, salvarAnotacao } from "@/plataforma/registros";

/** Chamada pela página da aula ao abrir (nunca durante a renderização, por causa do prefetch). */
export async function registrarVisitaAcao(aulaId: string): Promise<void> {
  const aluno = await exigirAluno();
  if (typeof aulaId !== "string" || !aulaPorId(aulaId)) return;
  registrarVisita(aluno.id, aulaId);
}

/** Soma tempo de estudo na aula (a página chama a cada minuto com a aba visível). */
export async function adicionarTempoAcao(aulaId: string, segundos: number): Promise<void> {
  const aluno = await exigirAluno();
  if (typeof aulaId !== "string" || !aulaPorId(aulaId) || typeof segundos !== "number") return;
  adicionarTempo(aluno.id, aulaId, segundos);
}

/** Marca ou desmarca a aula como concluída. Campos: aula e concluida ("sim" ou "nao"). */
export async function concluirAulaAcao(formData: FormData): Promise<void> {
  const aluno = await exigirAluno();
  const aulaId = formData.get("aula");
  if (typeof aulaId !== "string" || !aulaPorId(aulaId)) return;
  definirConclusao(aluno.id, aulaId, formData.get("concluida") === "sim");
  revalidatePath("/painel", "layout");
}

/** Conclui a aula e segue: para a próxima aula, ou para o quiz quando o módulo acabou. */
export async function concluirEIrParaProxima(formData: FormData): Promise<void> {
  const aluno = await exigirAluno();
  const aulaId = formData.get("aula");
  const aula = typeof aulaId === "string" ? aulaPorId(aulaId) : undefined;
  if (!aula) return;

  definirConclusao(aluno.id, aula.id, true);
  revalidatePath("/painel", "layout");

  const ultimaDoModulo = aula.posicaoNoModulo === aula.modulo.aulas.length;
  const seguinte = aulaSeguinte(aula.id);
  redirect(ultimaDoModulo || !seguinte ? `/painel/quiz/${aula.modulo.id}` : `/painel/aulas/${seguinte.id}`);
}

/** Guarda a anotação da aula. Texto vazio apaga. */
export async function salvarAnotacaoAcao(aulaId: string, texto: string): Promise<{ ok: boolean; mensagem?: string }> {
  const aluno = await exigirAluno();
  if (typeof aulaId !== "string" || typeof texto !== "string") {
    return { ok: false, mensagem: "Não deu para salvar a anotação." };
  }
  try {
    salvarAnotacao(aluno.id, aulaId, texto);
  } catch (erro) {
    return { ok: false, mensagem: erro instanceof Error ? erro.message : "Não deu para salvar a anotação." };
  }
  return { ok: true };
}
