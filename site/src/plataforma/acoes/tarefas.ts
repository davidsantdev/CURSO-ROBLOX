"use server";

import { revalidatePath } from "next/cache";
import { exigirAluno } from "@/plataforma/dal";
import { definirTarefa } from "@/plataforma/registros";

export type EstadoTarefa = { ok: boolean; mensagem?: string };

/**
 * Marca ou desmarca a tarefa de uma aula. Usada pelo formulário da página da aula e pela
 * lista de tarefas (useActionState). Campos do FormData:
 * - aula: id da aula (obrigatório)
 * - feita: "sim" marca, "nao" desmarca
 * - link e comentario: opcionais. Só mudam quando o campo vem no formulário; vazio apaga.
 */
export async function salvarTarefa(_estado: EstadoTarefa, formData: FormData): Promise<EstadoTarefa> {
  const aluno = await exigirAluno();
  const aulaId = formData.get("aula");
  const feita = formData.get("feita");
  if (typeof aulaId !== "string" || (feita !== "sim" && feita !== "nao")) {
    return { ok: false, mensagem: "Não deu para salvar a tarefa. Recarregue a página e tente de novo." };
  }

  const link = formData.get("link");
  const comentario = formData.get("comentario");
  try {
    definirTarefa(aluno.id, aulaId, feita === "sim", {
      link: typeof link === "string" ? link : undefined,
      comentario: typeof comentario === "string" ? comentario : undefined,
    });
  } catch (erro) {
    return { ok: false, mensagem: erro instanceof Error ? erro.message : "Não deu para salvar a tarefa." };
  }

  revalidatePath("/painel", "layout");
  return { ok: true, mensagem: feita === "sim" ? "Tarefa feita! Mandou bem." : "Tarefa desmarcada." };
}
