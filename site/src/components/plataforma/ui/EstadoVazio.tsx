import type { ReactNode } from "react";

type Props = { titulo: string; texto: string; acao?: ReactNode };

/** Um tijolo pronto e o contorno tracejado do próximo: "ainda não tem nada aqui, o próximo bloco é seu". */
function Desenho() {
  return (
    <svg viewBox="0 0 120 64" aria-hidden="true" focusable="false" className="h-16 w-auto">
      <g stroke="var(--color-tinta)" strokeWidth="3" strokeLinejoin="round">
        <rect x="12" y="10" width="11" height="8" rx="2" fill="var(--color-amarelo)" />
        <rect x="31" y="10" width="11" height="8" rx="2" fill="var(--color-amarelo)" />
        <rect x="5" y="16" width="44" height="26" rx="4.5" fill="var(--color-amarelo)" />
      </g>
      <g
        fill="none"
        stroke="var(--color-tinta-suave)"
        strokeWidth="3"
        strokeDasharray="5 4.5"
        strokeLinejoin="round"
        opacity="0.55"
      >
        <rect x="78" y="10" width="11" height="8" rx="2" />
        <rect x="97" y="10" width="11" height="8" rx="2" />
        <rect x="71" y="16" width="44" height="26" rx="4.5" />
      </g>
      <path d="M5 54h110" stroke="var(--color-tinta)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** Para listas vazias: diz o que vai aparecer ali e qual é o próximo passo. */
export function EstadoVazio({ titulo, texto, acao }: Props) {
  return (
    <div className="flex flex-col items-center rounded-[14px] border-3 border-dashed border-tinta/30 bg-papel/60 px-5 py-9 text-center sm:px-8">
      <Desenho />
      <p className="titulo-bloco mt-4 text-xl text-balance">{titulo}</p>
      <p className="mt-2 max-w-[30rem] text-[1rem] text-pretty text-tinta-suave">{texto}</p>
      {acao && <div className="mt-6">{acao}</div>}
    </div>
  );
}
