"use client";

import { useActionState, useState } from "react";
import { criarSenhaDoConvite, type EstadoFormulario } from "@/plataforma/acoes/conta";

const INICIAL: EstadoFormulario = { ok: true };

type Props = {
  token: string;
  nome: string;
  email: string;
  /** true quando o aluno já tinha senha: o link serve para criar uma nova. */
  novaSenha: boolean;
  senhaMinima: number;
  linkTermos: string;
  linkPrivacidade: string;
};

export function FormularioConvite({ token, nome, email, novaSenha, senhaMinima, linkTermos, linkPrivacidade }: Props) {
  const [estado, acao, enviando] = useActionState(criarSenhaDoConvite, INICIAL);
  const [senha, setSenha] = useState("");
  const curta = senha.length > 0 && senha.length < senhaMinima;
  const campo = "mt-1.5 w-full rounded-[10px] border-3 border-tinta bg-papel px-3.5 py-2.5 text-[1.02rem]";

  return (
    <div className="tijolo p-6 sm:p-8">
      <h2 className="titulo-secao text-[1.8rem]">
        {novaSenha ? "Crie uma nova senha" : `Oi, ${nome.split(" ")[0]}! Crie sua senha`}
      </h2>
      <p className="mt-1.5 text-tinta-suave">
        Para entrar com <strong className="text-tinta">{email}</strong>.
      </p>

      <form action={acao} className="mt-6 space-y-4">
        <input type="hidden" name="token" value={token} />
        <div>
          <label htmlFor="nome" className="titulo-bloco text-[0.95rem]">
            Seu nome
          </label>
          <input id="nome" name="nome" defaultValue={nome} required maxLength={80} autoComplete="name" className={campo} />
        </div>
        <div>
          <label htmlFor="senha" className="titulo-bloco text-[0.95rem]">
            Senha
          </label>
          <input
            id="senha"
            name="senha"
            type="password"
            required
            minLength={senhaMinima}
            autoComplete="new-password"
            value={senha}
            onChange={(evento) => setSenha(evento.target.value)}
            aria-describedby="dica-senha"
            className={campo}
          />
          <p id="dica-senha" className={`mt-1 text-[0.9rem] ${curta ? "font-semibold text-vermelho" : "text-tinta-suave"}`}>
            Pelo menos {senhaMinima} caracteres. Uma frase curta é fácil de lembrar e difícil de adivinhar.
          </p>
        </div>
        <div>
          <label htmlFor="confirmacao" className="titulo-bloco text-[0.95rem]">
            Repita a senha
          </label>
          <input
            id="confirmacao"
            name="confirmacao"
            type="password"
            required
            minLength={senhaMinima}
            autoComplete="new-password"
            className={campo}
          />
        </div>

        <p aria-live="polite" className="min-h-[1.5rem] text-[0.95rem] font-semibold text-vermelho">
          {!estado.ok && estado.mensagem}
        </p>

        <button type="submit" className="botao w-full" disabled={enviando}>
          {enviando ? "Criando…" : novaSenha ? "Salvar nova senha" : "Criar senha e entrar"}
        </button>
        <p className="text-[0.88rem] text-tinta-suave">
          Ao continuar, você concorda com os{" "}
          <a className="link" href={linkTermos}>
            termos de uso
          </a>{" "}
          e a{" "}
          <a className="link" href={linkPrivacidade}>
            política de privacidade
          </a>
          .
        </p>
      </form>
    </div>
  );
}
