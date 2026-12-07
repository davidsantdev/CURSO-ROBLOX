import { useId, type ReactNode } from "react";
import type { CorTijolo } from "@/curso/tipos";
import { FUNDO_CLARO } from "./cores";

type Props = {
  titulo?: string;
  /** Fica à direita do título: um link "Ver tudo", uma etiqueta, um botão. */
  acao?: ReactNode;
  /** Cor de tijolo pinta o fundo com o tom claro. "estudio" é o cartão escuro (use texto claro dentro). */
  cor?: CorTijolo | "papel" | "estudio";
  className?: string;
  children?: ReactNode;
};

/** Superfície padrão da plataforma: um tijolo com borda de tinta e sombra dura. */
export function Cartao({ titulo, acao, cor = "papel", className = "", children }: Props) {
  const idTitulo = useId();
  const fundo = cor === "papel" ? "bg-papel" : cor === "estudio" ? "bg-estudio text-papel" : FUNDO_CLARO[cor];
  const temTopo = Boolean(titulo || acao);

  return (
    <section
      aria-labelledby={titulo ? idTitulo : undefined}
      className={`min-w-0 rounded-[14px] border-3 border-tinta p-5 shadow-[6px_6px_0_var(--color-tinta)] sm:p-6 ${fundo} ${className}`}
    >
      {temTopo && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          {titulo && (
            <h2 id={idTitulo} className="titulo-bloco text-[1.1875rem] sm:text-xl">
              {titulo}
            </h2>
          )}
          {/* Ao lado do título, o justify-between leva a ação para a direita; se ela não couber e
              descer de linha, fica à esquerda, embaixo do título, em vez de solta no canto. */}
          {acao && <div className={titulo ? "shrink-0" : "ml-auto shrink-0"}>{acao}</div>}
        </div>
      )}
      {children}
    </section>
  );
}
