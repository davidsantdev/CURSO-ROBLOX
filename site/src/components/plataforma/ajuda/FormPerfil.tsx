"use client";

import { useActionState, useState } from "react";
import { Avatar } from "@/components/plataforma/ui/Avatar";
import { salvarPerfil, trocarSenhaAcao, type EstadoPerfil } from "@/plataforma/acoes/perfil";

type Cor = "amarelo" | "azul" | "vermelho" | "verde" | "ceu";

const CORES: { valor: Cor; nome: string; fundo: string }[] = [
  { valor: "amarelo", nome: "Amarelo", fundo: "bg-amarelo" },
  { valor: "azul", nome: "Azul", fundo: "bg-azul" },
  { valor: "vermelho", nome: "Vermelho", fundo: "bg-vermelho" },
  { valor: "verde", nome: "Verde", fundo: "bg-verde" },
  { valor: "ceu", nome: "Céu", fundo: "bg-ceu" },
];

const INICIAL: EstadoPerfil = { ok: true };
const CAMPO = "mt-1.5 w-full rounded-[10px] border-3 border-tinta bg-papel px-3.5 py-2.5 text-[1rem]";

function Aviso({ estado }: { estado: EstadoPerfil }) {
  return (
    <p aria-live="polite" className={`text-[0.95rem] font-semibold ${estado.ok ? "text-verde" : "text-vermelho"}`}>
      {estado.mensagem}
    </p>
  );
}

/** Nome, cor do avatar (com prévia) e meta semanal. */
export function FormPerfil({ nome, cor, meta }: { nome: string; cor: Cor; meta: number }) {
  const [estado, acao, salvando] = useActionState(salvarPerfil, INICIAL);
  // Tudo no estado: o React limpa o formulário a cada envio, e o que foi salvo precisa ficar na tela.
  const [nomeAtual, setNomeAtual] = useState(nome);
  const [corAtual, setCorAtual] = useState<Cor>(cor);
  const [metaAtual, setMetaAtual] = useState(meta);

  return (
    <form action={acao} className="space-y-5">
      <div className="flex items-center gap-4">
        <Avatar nome={nomeAtual || "?"} cor={corAtual} tamanho="g" />
        <p className="text-[0.95rem] text-tinta-suave">É assim que você aparece no topo da plataforma.</p>
      </div>

      <div>
        <label htmlFor="nome" className="titulo-bloco text-[0.95rem]">
          Seu nome
        </label>
        <input
          id="nome"
          name="nome"
          required
          maxLength={80}
          value={nomeAtual}
          onChange={(evento) => setNomeAtual(evento.target.value)}
          className={CAMPO}
        />
      </div>

      <fieldset>
        <legend className="titulo-bloco text-[0.95rem]">Cor do avatar</legend>
        <div className="mt-2 flex flex-wrap gap-2.5">
          {CORES.map((opcao) => (
            <label
              key={opcao.valor}
              className={`flex cursor-pointer items-center gap-2 rounded-[10px] border-3 px-3 py-2 font-semibold ${
                corAtual === opcao.valor ? "border-tinta bg-amarelo-claro shadow-[3px_3px_0_var(--color-tinta)]" : "border-chao-2"
              }`}
            >
              <input
                type="radio"
                name="cor"
                value={opcao.valor}
                checked={corAtual === opcao.valor}
                onChange={() => setCorAtual(opcao.valor)}
                className="sr-only"
              />
              <span aria-hidden="true" className={`size-5 rounded-[5px] border-2 border-tinta ${opcao.fundo}`} />
              {opcao.nome}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="meta" className="titulo-bloco text-[0.95rem]">
          Meta da semana
        </label>
        <select
          id="meta"
          name="meta"
          value={metaAtual}
          onChange={(evento) => setMetaAtual(Number(evento.target.value))}
          className={CAMPO}
        >
          {Array.from({ length: 14 }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? "aula" : "aulas"} por semana
            </option>
          ))}
        </select>
        <p className="mt-1 text-[0.88rem] text-tinta-suave">
          Escolha algo que caiba na sua rotina. Dá para mudar quando quiser.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" className="botao" disabled={salvando}>
          {salvando ? "Salvando…" : "Salvar perfil"}
        </button>
        <Aviso estado={estado} />
      </div>
    </form>
  );
}

/** Troca de senha (pede a atual). */
export function FormSenha({ senhaMinima }: { senhaMinima: number }) {
  const [estado, acao, salvando] = useActionState(trocarSenhaAcao, INICIAL);
  return (
    <form action={acao} className="space-y-4">
      <div>
        <label htmlFor="atual" className="titulo-bloco text-[0.95rem]">
          Senha atual
        </label>
        <input id="atual" name="atual" type="password" required autoComplete="current-password" className={CAMPO} />
      </div>
      <div>
        <label htmlFor="nova" className="titulo-bloco text-[0.95rem]">
          Nova senha
        </label>
        <input
          id="nova"
          name="nova"
          type="password"
          required
          minLength={senhaMinima}
          autoComplete="new-password"
          className={CAMPO}
        />
      </div>
      <div>
        <label htmlFor="confirmacao" className="titulo-bloco text-[0.95rem]">
          Repita a nova senha
        </label>
        <input
          id="confirmacao"
          name="confirmacao"
          type="password"
          required
          minLength={senhaMinima}
          autoComplete="new-password"
          className={CAMPO}
        />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" className="botao botao-claro" disabled={salvando}>
          {salvando ? "Trocando…" : "Trocar senha"}
        </button>
        <Aviso estado={estado} />
      </div>
    </form>
  );
}
