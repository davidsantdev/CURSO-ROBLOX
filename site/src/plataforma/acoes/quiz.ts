"use server";

import { revalidatePath } from "next/cache";
import { moduloPorId } from "@/curso";
import { exigirAluno } from "@/plataforma/dal";
import { salvarTentativaQuiz } from "@/plataforma/registros";

export type ResultadoQuiz =
  | { ok: true; acertos: number; total: number; revisao: { correta: number; explicacao: string }[] }
  | { ok: false; mensagem: string };

/**
 * Corrige o quiz no servidor. As respostas certas e as explicações só saem daqui DEPOIS que o
 * aluno responde: a página do quiz manda para o navegador só os enunciados e as opções.
 */
export async function responderQuiz(moduloId: string, respostas: number[]): Promise<ResultadoQuiz> {
  const aluno = await exigirAluno();
  const modulo = typeof moduloId === "string" ? moduloPorId(moduloId) : undefined;
  if (!modulo) return { ok: false, mensagem: "Este quiz não existe." };

  try {
    const { acertos, total, corretas } = salvarTentativaQuiz(aluno.id, modulo.id, respostas);
    revalidatePath("/painel", "layout");
    return {
      ok: true,
      acertos,
      total,
      revisao: modulo.quiz.map((pergunta, i) => ({ correta: corretas[i], explicacao: pergunta.explicacao })),
    };
  } catch (erro) {
    return { ok: false, mensagem: erro instanceof Error ? erro.message : "Não deu para enviar. Tente de novo." };
  }
}
