import type { CorTijolo } from "@/curso/tipos";
import { Icone, type NomeIcone } from "../Icones";
import { FUNDO_CLARO, FUNDO_FORTE, ICONE_NO_FORTE } from "./cores";

type Props = {
  rotulo: string;
  /** Já formatado: "12", "42%", "3 dias", "1h 20min". */
  valor: string;
  detalhe?: string;
  cor: CorTijolo;
  icone: NomeIcone;
};

/** Um número grande com rótulo, num tijolo colorido. Para a fileira de números do painel. */
export function CartaoNumero({ rotulo, valor, detalhe, cor, icone }: Props) {
  return (
    <div
      className={`flex min-w-0 flex-col rounded-[14px] border-3 border-tinta p-4 shadow-[5px_5px_0_var(--color-tinta)] sm:p-5 ${FUNDO_CLARO[cor]}`}
    >
      <div className="flex items-center gap-2.5">
        <span
          className={`grid size-10 shrink-0 place-items-center rounded-[10px] border-3 border-tinta ${FUNDO_FORTE[cor]} ${ICONE_NO_FORTE[cor]}`}
        >
          <Icone nome={icone} className="size-[1.3rem]" />
        </span>
        <p className="min-w-0 text-[0.9375rem] leading-tight font-bold">{rotulo}</p>
      </div>
      <p className="titulo-display mt-3.5 text-[2.125rem] break-words sm:text-[2.5rem]">{valor}</p>
      {detalhe && <p className="mt-1.5 text-[0.875rem] leading-snug text-tinta-suave">{detalhe}</p>}
    </div>
  );
}
