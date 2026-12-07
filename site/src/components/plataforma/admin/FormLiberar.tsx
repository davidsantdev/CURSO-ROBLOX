"use client";

import { useActionState } from "react";
import { CopiarTexto } from "@/components/plataforma/ui/CopiarTexto";
import { liberarAcessoAdmin, type EstadoLink } from "@/plataforma/acoes/admin";

const INICIAL: EstadoLink = { ok: true };

/** Libera o acesso e mostra o link de convite e uma mensagem pronta para mandar ao aluno. */
export function FormLiberar({ marca }: { marca: string }) {
  const [estado, acao, enviando] = useActionState(liberarAcessoAdmin, INICIAL);
  const campo = "mt-1.5 w-full rounded-[10px] border-3 border-tinta bg-papel px-3.5 py-2.5 text-[1rem]";
  const mensagemPronta = estado.link
    ? `Oi, ${estado.nome?.split(" ")[0] ?? ""}! Seu acesso à ${marca} está liberado. Crie sua senha por este link (vale por 7 dias e funciona uma vez): ${estado.link}`
    : "";

  return (
    <div className="space-y-5">
      <form action={acao} className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="liberar-nome" className="titulo-bloco text-[0.95rem]">
            Nome do aluno
          </label>
          <input id="liberar-nome" name="nome" required maxLength={80} className={campo} />
        </div>
        <div>
          <label htmlFor="liberar-email" className="titulo-bloco text-[0.95rem]">
            E-mail
          </label>
          <input id="liberar-email" name="email" type="email" required className={campo} />
        </div>
        <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
          <button type="submit" className="botao" disabled={enviando}>
            {enviando ? "Liberando…" : "Liberar acesso"}
          </button>
          <p aria-live="polite" className={`text-[0.95rem] font-semibold ${estado.ok ? "text-verde" : "text-vermelho"}`}>
            {estado.mensagem}
          </p>
        </div>
      </form>

      {estado.link && (
        <div className="space-y-3 rounded-[12px] border-3 border-tinta bg-verde-claro p-4">
          <p className="titulo-bloco">Link de acesso (vale 7 dias, uso único)</p>
          <p className="rounded-[8px] border-2 border-tinta bg-papel px-3 py-2 font-mono text-[0.85rem] break-all">{estado.link}</p>
          <div className="flex flex-wrap gap-3">
            <CopiarTexto texto={estado.link} rotulo="Copiar link" />
            <CopiarTexto texto={mensagemPronta} rotulo="Copiar mensagem pronta" />
          </div>
          <p className="text-[0.88rem] text-tinta-suave">
            A mensagem pronta já vem com o link: é só colar no WhatsApp ou no e-mail do aluno.
          </p>
        </div>
      )}
    </div>
  );
}
