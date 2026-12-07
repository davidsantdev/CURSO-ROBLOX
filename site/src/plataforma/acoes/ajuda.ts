"use server";

import { revalidatePath } from "next/cache";
import { criarPedidoAjuda, marcarResolvido } from "@/plataforma/ajuda";
import { exigirAluno } from "@/plataforma/dal";

export type EstadoAjuda = { ok: boolean; mensagem?: string; enviados: number };

/** Envia um pedido de ajuda (assunto, mensagem e, se quiser, a aula). */
export async function pedirAjuda(estado: EstadoAjuda, formData: FormData): Promise<EstadoAjuda> {
  const aluno = await exigirAluno();
  const assunto = formData.get("assunto");
  const mensagem = formData.get("mensagem");
  const aula = formData.get("aula");
  if (typeof assunto !== "string" || typeof mensagem !== "string") {
    return { ...estado, ok: false, mensagem: "Preencha o assunto e a mensagem." };
  }

  try {
    criarPedidoAjuda(aluno.id, { assunto, mensagem, aulaId: typeof aula === "string" && aula ? aula : null });
  } catch (erro) {
    return { ...estado, ok: false, mensagem: erro instanceof Error ? erro.message : "Não deu para enviar. Tente de novo." };
  }

  revalidatePath("/painel", "layout");
  // "enviados" muda a cada envio: o formulário usa isso para se limpar.
  return { ok: true, mensagem: "Pedido enviado! A resposta aparece aqui e no sino.", enviados: estado.enviados + 1 };
}

/** O aluno marca o próprio pedido como resolvido. */
export async function marcarPedidoResolvido(formData: FormData): Promise<void> {
  const aluno = await exigirAluno();
  const id = Number(formData.get("pedido"));
  if (!Number.isInteger(id) || id <= 0) return;
  try {
    marcarResolvido(id, aluno.id);
  } catch {
    return;
  }
  revalidatePath("/painel", "layout");
}
