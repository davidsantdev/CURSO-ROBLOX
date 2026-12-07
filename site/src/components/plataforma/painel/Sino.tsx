"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Icone } from "@/components/plataforma/Icones";
import { marcarNotificacoesLidas } from "@/plataforma/acoes/notificacoes";

export type AvisoDoSino = {
  id: number;
  tipo: "ajuda" | "conquista" | "aviso";
  titulo: string;
  texto: string | null;
  link: string | null;
  quando: string;
  lida: boolean;
};

const ICONE_DO_TIPO = { ajuda: "mensagem", conquista: "trofeu", aviso: "sino" } as const;

/** O sino do topo: contagem de avisos não lidos e a lista num painel que abre por cima. */
export function Sino({ naoLidas, avisos }: { naoLidas: number; avisos: AvisoDoSino[] }) {
  const caixa = useRef<HTMLDetailsElement>(null);

  // Fecha ao clicar fora ou com Esc (o foco volta para o botão).
  useEffect(() => {
    function aoClicar(evento: MouseEvent) {
      const detalhes = caixa.current;
      if (detalhes?.open && !detalhes.contains(evento.target as Node)) detalhes.open = false;
    }
    function aoTeclar(evento: KeyboardEvent) {
      const detalhes = caixa.current;
      if (evento.key === "Escape" && detalhes?.open) {
        detalhes.open = false;
        detalhes.querySelector("summary")?.focus();
      }
    }
    document.addEventListener("click", aoClicar);
    document.addEventListener("keydown", aoTeclar);
    return () => {
      document.removeEventListener("click", aoClicar);
      document.removeEventListener("keydown", aoTeclar);
    };
  }, []);

  return (
    <details ref={caixa} className="relative">
      <summary
        aria-label={naoLidas ? `Avisos: ${naoLidas} não lidos` : "Avisos"}
        className="relative grid size-11 cursor-pointer place-items-center rounded-[10px] border-3 border-tinta bg-papel shadow-[3px_3px_0_var(--color-tinta)] hover:bg-amarelo-claro"
      >
        <Icone nome="sino" className="size-5" />
        {naoLidas > 0 && (
          <span
            aria-hidden="true"
            className="absolute -top-2 -right-2 grid min-w-6 place-items-center rounded-full border-2 border-tinta bg-vermelho px-1 text-[0.75rem] font-bold text-papel"
          >
            {naoLidas > 9 ? "9+" : naoLidas}
          </span>
        )}
      </summary>

      <div className="absolute right-0 z-30 mt-3 w-[min(22rem,calc(100vw-1.5rem))] rounded-[14px] border-3 border-tinta bg-papel shadow-[6px_6px_0_var(--color-tinta)]">
        <div className="flex items-center justify-between gap-3 border-b-3 border-tinta px-4 py-3">
          <p className="titulo-bloco">Avisos</p>
          {naoLidas > 0 && (
            <form action={marcarNotificacoesLidas}>
              <button type="submit" className="text-[0.88rem] font-semibold underline underline-offset-4">
                Marcar todas como lidas
              </button>
            </form>
          )}
        </div>
        {avisos.length === 0 ? (
          <p className="px-4 py-6 text-center text-[0.95rem] text-tinta-suave">Nenhum aviso por enquanto.</p>
        ) : (
          <ul className="max-h-[22rem] divide-y-2 divide-chao-2 overflow-y-auto">
            {avisos.map((aviso) => {
              const conteudo = (
                <span className="flex gap-3 px-4 py-3">
                  <span
                    className={`grid size-9 shrink-0 place-items-center rounded-[8px] border-2 border-tinta ${aviso.lida ? "bg-chao" : "bg-amarelo"}`}
                  >
                    <Icone nome={ICONE_DO_TIPO[aviso.tipo]} className="size-4.5" />
                  </span>
                  <span className="min-w-0 text-[0.92rem] leading-snug">
                    <span className={`block ${aviso.lida ? "font-medium" : "font-bold"}`}>
                      {aviso.titulo}
                      {!aviso.lida && <span className="sr-only"> (novo)</span>}
                    </span>
                    {aviso.texto && <span className="mt-0.5 block text-tinta-suave">{aviso.texto}</span>}
                    <span className="mt-1 block text-[0.8rem] text-tinta-suave">{aviso.quando}</span>
                  </span>
                </span>
              );
              return (
                <li key={aviso.id}>
                  {aviso.link ? (
                    <Link href={aviso.link} className="block hover:bg-chao/70">
                      {conteudo}
                    </Link>
                  ) : (
                    conteudo
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </details>
  );
}
