"use client";

import { useActionState, useState } from "react";
import { responderPedidoAdmin, type EstadoSimples } from "@/plataforma/acoes/admin";

const INICIAL: EstadoSimples = { ok: true };

/** Resposta do professor a um pedido de ajuda. O texto fica no estado para não sumir num erro. */
export function FormResposta({ pedidoId, maximo }: { pedidoId: number; maximo: number }) {
  const [estado, acao, enviando] = useActionState(responderPedidoAdmin, INICIAL);
  const [resposta, setResposta] = useState("");
  return (
    <form action={acao} className="space-y-3">
      <input type="hidden" name="pedido" value={pedidoId} />
      <label htmlFor={`resposta-${pedidoId}`} className="titulo-bloco text-[0.95rem]">
        Sua resposta
      </label>
      <textarea
        id={`resposta-${pedidoId}`}
        name="resposta"
        required
        rows={4}
        maxLength={maximo}
        value={resposta}
        onChange={(evento) => setResposta(evento.target.value)}
        placeholder="Explique com calma. Se ajudar, peça um print ou um trecho do código."
        className="w-full rounded-[10px] border-3 border-tinta bg-papel px-3.5 py-2.5 text-[1rem]"
      />
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" className="botao botao-pequeno" disabled={enviando}>
          {enviando ? "Enviando…" : "Responder"}
        </button>
        <p aria-live="polite" className={`text-[0.92rem] font-semibold ${estado.ok ? "text-verde" : "text-vermelho"}`}>
          {estado.mensagem}
        </p>
      </div>
    </form>
  );
}
