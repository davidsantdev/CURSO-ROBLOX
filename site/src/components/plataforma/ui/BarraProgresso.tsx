import type { CorTijolo } from "@/curso/tipos";
import { FUNDO_FORTE, limitarProgresso } from "./cores";

type Props = {
  /** De 0 a 1. */
  valor: number;
  cor?: CorTijolo;
  /** Nome da barra para leitores de tela, ex.: "Progresso do módulo 3". */
  rotulo: string;
  tamanho?: "fina" | "media" | "grossa";
  /** Use sobre o cartão escuro (bg-estudio). */
  escuro?: boolean;
};

const ALTURA = {
  fina: "h-3 border-2",
  media: "h-[1.125rem] border-3",
  grossa: "h-7 border-3",
};

/** Barra de progresso em forma de trilho: a parte feita é um tijolo colorido com a ponta marcada. */
export function BarraProgresso({ valor, cor = "verde", rotulo, tamanho = "media", escuro = false }: Props) {
  const fracao = limitarProgresso(valor);
  const percentual = Math.round(fracao * 100);
  // A divisória só aparece no meio do caminho: no 0 não há tijolo e no 100% ela dobraria a borda.
  const comDivisoria = fracao > 0 && fracao < 1;

  return (
    <div
      role="progressbar"
      aria-label={rotulo}
      aria-valuenow={percentual}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuetext={`${percentual}%`}
      className={`w-full overflow-hidden rounded-full ${ALTURA[tamanho]} ${
        escuro ? "border-sombra-estudio bg-estudio-3" : "border-tinta bg-chao"
      }`}
    >
      <div
        className={`h-full ${FUNDO_FORTE[cor]} ${comDivisoria ? (tamanho === "fina" ? "border-r-2" : "border-r-3") : ""} ${
          escuro ? "border-sombra-estudio" : "border-tinta"
        } ${tamanho === "grossa" ? "pinos-barra" : ""}`}
        style={{ width: `${fracao * 100}%` }}
      />
    </div>
  );
}
