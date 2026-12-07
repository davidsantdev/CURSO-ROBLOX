"use client";

import { useActionState } from "react";
import { criarSenhaDaCompra, type EstadoCompra } from "@/plataforma/acoes/compra";

const INICIAL: EstadoCompra = { ok: true };

/** "Criar minha senha agora": abre a tela de senha da conta que a compra acabou de liberar. */
export function BotaoCriarSenha() {
  const [estado, acao, enviando] = useActionState(criarSenhaDaCompra, INICIAL);
  return (
    <form action={acao} className="space-y-3">
      <button type="submit" className="botao w-full text-lg" disabled={enviando}>
        {enviando ? "Abrindo…" : "Criar minha senha agora"}
      </button>
      <p aria-live="polite" className="min-h-[1.25rem] text-[0.95rem] font-semibold text-vermelho">
        {!estado.ok && estado.mensagem}
      </p>
    </form>
  );
}
