"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { demos } from "@/conteudo";
import { realcarLinha } from "@/lib/realceLuau";

function rotuloLinhas([de, ate]: [number, number]) {
  return de === ate ? `Linha ${de}` : `Linhas ${de} a ${ate}`;
}

/** Abas com exemplos: o pedido feito à IA, o código Luau e notas que destacam cada parte. */
export function ExemplosIA() {
  const [aba, setAba] = useState(0);
  const [nota, setNota] = useState(0);
  const abas = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  const demo = demos[aba];
  const linhas = demo.codigo.split("\n");
  const destaque = demo.notas[nota]?.linhas;

  function escolher(i: number) {
    setAba(i);
    setNota(0);
  }

  function aoTeclar(evento: KeyboardEvent<HTMLButtonElement>, i: number) {
    let proxima = -1;
    if (evento.key === "ArrowRight") proxima = (i + 1) % demos.length;
    else if (evento.key === "ArrowLeft") proxima = (i - 1 + demos.length) % demos.length;
    else if (evento.key === "Home") proxima = 0;
    else if (evento.key === "End") proxima = demos.length - 1;
    if (proxima < 0) return;
    evento.preventDefault();
    escolher(proxima);
    abas.current[proxima]?.focus();
  }

  return (
    <div className="mt-10 lg:mt-12">
      <div role="tablist" aria-label="Exemplos de pedidos para a IA" className="flex flex-wrap gap-3">
        {demos.map((d, i) => {
          const ativa = i === aba;
          return (
            <button
              key={d.rotulo}
              ref={(botao) => {
                abas.current[i] = botao;
              }}
              type="button"
              role="tab"
              id={`${id}-aba-${i}`}
              aria-selected={ativa}
              aria-controls={`${id}-painel`}
              tabIndex={ativa ? 0 : -1}
              onClick={() => escolher(i)}
              onKeyDown={(evento) => aoTeclar(evento, i)}
              className={`rounded-[10px] border-3 px-4 py-2.5 text-[0.975rem] font-bold transition-colors ${
                ativa
                  ? "border-sombra-estudio bg-amarelo text-tinta shadow-[4px_4px_0_var(--color-sombra-estudio)]"
                  : "border-estudio-3 bg-estudio-2 text-papel hover:border-[#4d5478]"
              }`}
            >
              {d.rotulo}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${id}-painel`}
        aria-labelledby={`${id}-aba-${aba}`}
        className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10"
      >
        <div>
          <div className="rounded-[14px] border-3 border-sombra-estudio bg-estudio-2 p-5 shadow-[5px_5px_0_var(--color-sombra-estudio)] sm:p-6">
            <p className="text-[0.875rem] font-bold text-amarelo">Seu pedido para a IA</p>
            <p className="mt-2 text-lg leading-snug text-papel sm:text-xl">{demo.pedido}</p>
          </div>

          <p className="mt-8 text-[0.875rem] font-bold text-[#b9bfdc]">O que cada parte faz</p>
          <ul className="mt-3 space-y-3">
            {demo.notas.map((n, i) => {
              const ativa = i === nota;
              return (
                <li key={`${aba}-${i}`}>
                  <button
                    type="button"
                    aria-pressed={ativa}
                    onClick={() => setNota(i)}
                    className={`w-full rounded-[12px] border-3 p-4 text-left transition-colors ${
                      ativa
                        ? "border-amarelo bg-[#2a2f48]"
                        : "border-estudio-3 bg-transparent hover:border-[#4d5478]"
                    }`}
                  >
                    <span className="font-mono text-[0.8125rem] font-semibold text-amarelo">
                      {rotuloLinhas(n.linhas)}
                    </span>
                    <span className="mt-1 block text-[1rem] leading-snug text-papel">{n.texto}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="min-w-0 self-start overflow-hidden rounded-[14px] border-3 border-sombra-estudio bg-[#141625] shadow-[6px_6px_0_var(--color-sombra-estudio)]">
          <div className="flex items-center gap-2.5 border-b-3 border-sombra-estudio bg-estudio-2 px-4 py-3">
            <span aria-hidden="true" className="size-3 rounded-[3px] bg-azul" />
            <span className="truncate font-mono text-[0.8125rem] text-[#b9bfdc]">{demo.arquivo}</span>
          </div>
          <pre className="codigo overflow-x-auto py-4 font-mono text-[0.8125rem] leading-[1.75] text-[#dfe3f5] sm:text-[0.875rem]">
            <code>
              {linhas.map((linha, i) => {
                const numero = i + 1;
                const marcada = destaque && numero >= destaque[0] && numero <= destaque[1];
                return (
                  <span
                    key={`${aba}-${i}`}
                    className={`grid grid-cols-[2.75rem_1fr] transition-opacity ${
                      marcada
                        ? "bg-[#2a2f48] shadow-[inset_4px_0_0_var(--color-amarelo)]"
                        : destaque
                          ? "opacity-50"
                          : ""
                    }`}
                  >
                    <span aria-hidden="true" className="pr-4 text-right text-[#6b7296] select-none">
                      {numero}
                    </span>
                    <span className="pr-5 whitespace-pre">{linha ? realcarLinha(linha) : " "}</span>
                  </span>
                );
              })}
            </code>
          </pre>
        </div>
      </div>
    </div>
  );
}
