"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { gerarLinkAdicional } from "@/plataforma/acesso";
import { callbackDoSegredo, segredoDeCompraValido } from "@/plataforma/cakto";
import { COOKIE_COMPRA } from "@/plataforma/integracoes";
import { situacaoDaCompra } from "@/plataforma/pedidos";

export type EstadoCompra = { ok: boolean; mensagem?: string };

/**
 * Botão "Criar minha senha agora" da página de obrigado. Só funciona no navegador que fez a
 * compra (o cookie guarda o segredo; o callback que passou pela Cakto é só o hash dele), e só
 * enquanto a conta ainda não tem senha: depois disso, o caminho é entrar com a senha.
 */
export async function criarSenhaDaCompra(): Promise<EstadoCompra> {
  const segredo = (await cookies()).get(COOKIE_COMPRA)?.value;
  if (!segredoDeCompraValido(segredo)) {
    return { ok: false, mensagem: "Não encontramos a sua compra neste navegador. Use o link que mandamos por e-mail." };
  }

  const situacao = situacaoDaCompra(callbackDoSegredo(segredo));
  if (situacao.tipo !== "liberada") {
    return { ok: false, mensagem: "O pagamento ainda não foi confirmado. Espere um pouquinho e tente de novo." };
  }
  if (situacao.alunoRevogado) {
    return { ok: false, mensagem: "O acesso desta compra está pausado. Fale com a gente pelo e-mail de contato." };
  }
  if (situacao.temSenha) redirect("/entrar");

  let caminho: string;
  try {
    caminho = gerarLinkAdicional(situacao.alunoId).caminho;
  } catch (erro) {
    return { ok: false, mensagem: erro instanceof Error ? erro.message : "Não deu para abrir o seu acesso." };
  }
  redirect(caminho);
}
