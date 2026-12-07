"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { Icone } from "@/components/plataforma/Icones";
import { responderQuiz } from "@/plataforma/acoes/quiz";

type Pergunta = { enunciado: string; opcoes: string[] };
type Revisao = { correta: number; explicacao: string }[];

type Props = {
  moduloId: string;
  /** Só enunciado e opções: a resposta certa nunca vem para o navegador antes do envio. */
  perguntas: Pergunta[];
  proximo: { href: string; rotulo: string };
};

const LETRAS = "ABCDEFGH";

export function QuizInterativo({ moduloId, perguntas, proximo }: Props) {
  const [respostas, setRespostas] = useState<number[]>(() => perguntas.map(() => -1));
  const [resultado, setResultado] = useState<{ acertos: number; total: number; revisao: Revisao } | null>(null);
  const [erro, setErro] = useState("");
  const [enviando, iniciar] = useTransition();
  const faltam = respostas.filter((r) => r < 0).length;

  function enviar(evento: React.FormEvent) {
    evento.preventDefault();
    setErro("");
    iniciar(async () => {
      const r = await responderQuiz(moduloId, respostas);
      if (r.ok) {
        setResultado({ acertos: r.acertos, total: r.total, revisao: r.revisao });
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setErro(r.mensagem);
      }
    });
  }

  if (resultado) {
    const { acertos, total, revisao } = resultado;
    const tudo = acertos === total;
    return (
      <div className="space-y-6">
        <section aria-live="polite" className={`tijolo p-6 sm:p-8 ${tudo ? "bg-verde-claro" : "bg-amarelo-claro"}`}>
          <p className="text-[0.95rem] font-semibold text-tinta-suave">Resultado</p>
          <p className="titulo-display mt-1 text-[3.2rem]">
            {acertos} de {total}
          </p>
          <p className="mt-2 text-[1.06rem]">
            {tudo
              ? "Nota máxima! Você dominou este módulo."
              : acertos >= total / 2
                ? "Mandou bem! Confira as explicações das que escaparam."
                : "Faz parte! Leia as explicações e tente de novo quando quiser."}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={proximo.href} className="botao">
              {proximo.rotulo}
              <Icone nome="seta" className="size-5" />
            </Link>
            <button
              type="button"
              className="botao botao-claro"
              onClick={() => {
                setRespostas(perguntas.map(() => -1));
                setResultado(null);
              }}
            >
              Tentar de novo
            </button>
          </div>
        </section>

        <ol className="space-y-4">
          {perguntas.map((pergunta, i) => {
            const certa = respostas[i] === revisao[i].correta;
            return (
              <li key={i} className="tijolo p-5 sm:p-6">
                <p className="flex items-start gap-3">
                  <span
                    className={`grid size-8 shrink-0 place-items-center rounded-[8px] border-2 border-tinta ${certa ? "bg-verde text-papel" : "bg-vermelho text-papel"}`}
                  >
                    <Icone nome={certa ? "check" : "fechar"} className="size-4" />
                    <span className="sr-only">{certa ? "Você acertou" : "Você errou"}</span>
                  </span>
                  <span className="titulo-bloco text-[1.08rem]">{pergunta.enunciado}</span>
                </p>
                <ul className="mt-3 space-y-1.5 pl-11 text-[0.97rem]">
                  {pergunta.opcoes.map((opcao, j) => {
                    const correta = j === revisao[i].correta;
                    const escolhida = j === respostas[i];
                    return (
                      <li
                        key={j}
                        className={correta ? "font-bold text-verde" : escolhida ? "text-vermelho line-through" : "text-tinta-suave"}
                      >
                        {LETRAS[j]}) {opcao}
                        {correta && " (resposta certa)"}
                        {escolhida && !correta && " (sua resposta)"}
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-3 ml-11 rounded-[10px] bg-chao px-3.5 py-2.5 text-[0.95rem]">{revisao[i].explicacao}</p>
              </li>
            );
          })}
        </ol>
      </div>
    );
  }

  return (
    <form onSubmit={enviar} className="space-y-5">
      {perguntas.map((pergunta, i) => (
        <fieldset key={i} className="tijolo p-5 sm:p-6">
          <legend className="sr-only">
            Pergunta {i + 1} de {perguntas.length}
          </legend>
          <p className="text-[0.88rem] font-semibold text-tinta-suave" aria-hidden="true">
            Pergunta {i + 1} de {perguntas.length}
          </p>
          <p className="titulo-bloco mt-1 text-[1.15rem]">{pergunta.enunciado}</p>
          <div className="mt-4 grid gap-2.5">
            {pergunta.opcoes.map((opcao, j) => {
              const marcada = respostas[i] === j;
              return (
                <label
                  key={j}
                  className={`flex cursor-pointer items-center gap-3 rounded-[10px] border-3 px-3.5 py-3 transition-colors ${
                    marcada ? "border-tinta bg-amarelo-claro shadow-[3px_3px_0_var(--color-tinta)]" : "border-chao-2 hover:border-tinta"
                  }`}
                >
                  <input
                    type="radio"
                    name={`pergunta-${i}`}
                    value={j}
                    checked={marcada}
                    onChange={() => setRespostas((atuais) => atuais.map((r, k) => (k === i ? j : r)))}
                    className="size-5 accent-tinta"
                  />
                  <span className="font-mono text-[0.9rem] font-semibold">{LETRAS[j]}</span>
                  <span>{opcao}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      ))}

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="botao" disabled={faltam > 0 || enviando}>
          {enviando ? "Corrigindo…" : "Enviar respostas"}
        </button>
        <p aria-live="polite" className="text-[0.95rem] font-semibold text-tinta-suave">
          {erro ? <span className="text-vermelho">{erro}</span> : faltam > 0 ? `Faltam ${faltam} de ${perguntas.length}` : "Tudo respondido!"}
        </p>
      </div>
    </form>
  );
}
