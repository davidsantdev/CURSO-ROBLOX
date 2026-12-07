"use client";

import { useActionState, useState } from "react";
import { pedirLinkDeAcesso, type EstadoFormulario } from "@/plataforma/acoes/conta";

const INICIAL: EstadoFormulario = { ok: true };

/**
 * Pede por e-mail um link para criar a senha ("esqueci minha senha" e "não recebi o acesso").
 * O e-mail fica no estado: o React limpa os campos a cada envio, e quem errou uma letra não
 * precisa redigitar tudo.
 */
export function FormPedirLink({ emailInicial = "", id = "pedir-link" }: { emailInicial?: string; id?: string }) {
  const [estado, acao, enviando] = useActionState(pedirLinkDeAcesso, INICIAL);
  const [email, setEmail] = useState(emailInicial);

  return (
    <form action={acao} className="space-y-3">
      <div>
        <label htmlFor={`${id}-email`} className="titulo-bloco text-[0.95rem]">
          E-mail usado na compra
        </label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          value={email}
          onChange={(evento) => setEmail(evento.target.value)}
          className="mt-1.5 w-full rounded-[10px] border-3 border-tinta bg-papel px-3.5 py-2.5 text-[1.02rem]"
        />
      </div>
      <button type="submit" className="botao botao-pequeno" disabled={enviando}>
        {enviando ? "Mandando…" : "Mandar link por e-mail"}
      </button>
      <p
        aria-live="polite"
        className={`min-h-[1.25rem] text-[0.95rem] font-semibold ${estado.ok ? "text-verde" : "text-vermelho"}`}
      >
        {estado.mensagem}
      </p>
    </form>
  );
}
