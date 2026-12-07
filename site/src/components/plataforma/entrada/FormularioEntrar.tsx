"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { entrar, type EstadoFormulario } from "@/plataforma/acoes/conta";
import { FormPedirLink } from "./FormPedirLink";

const INICIAL: EstadoFormulario = { ok: true };

/**
 * Formulário de entrada. Fica no shell estático da página (fora de Suspense) para nunca ser
 * trocado no meio da digitação. O e-mail fica no estado: o React limpa os campos do formulário
 * a cada envio, e ninguém quer redigitar o e-mail depois de errar a senha. O ?de= é lido da
 * barra de endereço na hora do envio (a action só aceita caminhos internos).
 */
export function FormularioEntrar({ emailContato }: { emailContato: string }) {
  const [estado, acao, enviando] = useActionState(entrar, INICIAL);
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [email, setEmail] = useState("");
  const [ajudaAberta, setAjudaAberta] = useState(false);

  function enviar(formData: FormData) {
    const de = new URLSearchParams(window.location.search).get("de");
    if (de) formData.set("de", de);
    acao(formData);
  }

  return (
    <div className="tijolo p-6 sm:p-8">
      <h2 className="titulo-secao text-[1.9rem]">Entrar</h2>
      <p className="mt-1.5 text-tinta-suave">Use o e-mail e a senha que você criou pelo link de acesso.</p>

      <form action={enviar} className="mt-6 space-y-4">
        <div>
          <label htmlFor="email" className="titulo-bloco text-[0.95rem]">
            E-mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(evento) => setEmail(evento.target.value)}
            className="mt-1.5 w-full rounded-[10px] border-3 border-tinta bg-papel px-3.5 py-2.5 text-[1.02rem]"
          />
        </div>

        <div>
          <label htmlFor="senha" className="titulo-bloco text-[0.95rem]">
            Senha
          </label>
          <div className="mt-1.5 flex rounded-[10px] border-3 border-tinta bg-papel focus-within:outline-3 focus-within:outline-offset-3 focus-within:outline-azul">
            <input
              id="senha"
              name="senha"
              type={mostrarSenha ? "text" : "password"}
              autoComplete="current-password"
              required
              className="min-w-0 flex-1 rounded-l-[8px] bg-transparent px-3.5 py-2.5 text-[1.02rem] focus-visible:outline-none"
            />
            <button
              type="button"
              onClick={() => setMostrarSenha((v) => !v)}
              aria-pressed={mostrarSenha}
              className="shrink-0 border-l-3 border-tinta px-3 text-[0.9rem] font-semibold hover:bg-chao"
            >
              {mostrarSenha ? "Esconder" : "Mostrar"}
            </button>
          </div>
        </div>

        <p aria-live="polite" className="min-h-[1.5rem] text-[0.95rem] font-semibold text-vermelho">
          {!estado.ok && estado.mensagem}
        </p>

        <button type="submit" className="botao w-full" disabled={enviando}>
          {enviando ? "Entrando…" : "Entrar"}
        </button>
      </form>

      <details
        className="group mt-6 rounded-[10px] border-3 border-dashed border-tinta/40 px-4 py-3"
        onToggle={(evento) => setAjudaAberta(evento.currentTarget.open)}
      >
        <summary className="cursor-pointer text-[0.97rem] font-semibold">
          Esqueci minha senha ou não recebi o acesso
        </summary>
        <p className="mt-2 mb-3 text-[0.95rem] text-tinta-suave">
          Mandamos um link para você criar uma senha nova. Se não chegar, escreva para{" "}
          <a className="link" href={`mailto:${emailContato}`}>
            {emailContato}
          </a>
          .
        </p>
        {/* Só monta aberto: assim já vem com o e-mail digitado acima. */}
        {ajudaAberta && <FormPedirLink emailInicial={email} id="entrar-link" />}
      </details>

      <p className="mt-5 text-[0.95rem] text-tinta-suave">
        Ainda não é aluno?{" "}
        <Link className="link text-tinta" href="/">
          Conheça o curso
        </Link>
      </p>
    </div>
  );
}
