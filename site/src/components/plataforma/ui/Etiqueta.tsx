import type { ReactNode } from "react";
import type { CorTijolo } from "@/curso/tipos";
import { FUNDO_FORTE, TEXTO_NO_FORTE } from "./cores";

type Props = { cor?: CorTijolo | "tinta" | "papel"; children: ReactNode };

/** Pílula curta para estados e categorias ("Concluída", "Novo", "Módulo 3"). Cabe um Icone dentro. */
export function Etiqueta({ cor = "papel", children }: Props) {
  const cores =
    cor === "papel" ? "bg-papel text-tinta" : cor === "tinta" ? "bg-tinta text-papel" : `${FUNDO_FORTE[cor]} ${TEXTO_NO_FORTE[cor]}`;

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border-2 border-tinta px-2.5 py-[0.1875rem] text-[0.8125rem] leading-tight font-bold whitespace-nowrap ${cores}`}
    >
      {children}
    </span>
  );
}
