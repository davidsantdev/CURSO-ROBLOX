import type { ReactNode } from "react";

type Props = { titulo: string; subtitulo?: string; acao?: ReactNode };

/** O h1 de cada página da plataforma, com uma ação opcional à direita (no celular, fica embaixo). */
export function TituloPagina({ titulo, subtitulo, acao }: Props) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="titulo-secao text-[clamp(2rem,3.6vw,2.75rem)]">{titulo}</h1>
        {subtitulo && <p className="mt-2.5 max-w-[44rem] text-lg text-pretty text-tinta-suave">{subtitulo}</p>}
      </div>
      {acao && <div className="shrink-0">{acao}</div>}
    </div>
  );
}
