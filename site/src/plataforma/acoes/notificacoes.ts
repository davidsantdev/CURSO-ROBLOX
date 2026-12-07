"use server";

import { revalidatePath } from "next/cache";
import { exigirAluno } from "@/plataforma/dal";
import { marcarTodasComoLidas } from "@/plataforma/notificacoes";

/** Marca todos os avisos do sino como lidos. */
export async function marcarNotificacoesLidas(): Promise<void> {
  const aluno = await exigirAluno();
  marcarTodasComoLidas(aluno.id);
  revalidatePath("/painel", "layout");
}
