import type { CorTijolo } from "@/curso/tipos";

/*
 * Classes de cada cor de tijolo, escritas por inteiro para o Tailwind encontrar.
 * Contraste: sobre o tom forte, só o azul pede texto branco (4,5:1); no vermelho e no
 * verde o branco fica abaixo de 4,5:1 em letra pequena, então o texto é tinta.
 */

/** Tom forte: blocos de ícone, preenchimento de barras, etiquetas. */
export const FUNDO_FORTE: Record<CorTijolo, string> = {
  amarelo: "bg-amarelo",
  azul: "bg-azul",
  vermelho: "bg-vermelho",
  verde: "bg-verde",
  ceu: "bg-ceu",
};

/** Tom claro: fundo de cartões, para o texto continuar fácil de ler. */
export const FUNDO_CLARO: Record<CorTijolo, string> = {
  amarelo: "bg-amarelo-claro",
  azul: "bg-azul-claro",
  vermelho: "bg-vermelho-claro",
  verde: "bg-verde-claro",
  ceu: "bg-ceu-claro",
};

/** Cor do texto sobre o tom forte. */
export const TEXTO_NO_FORTE: Record<CorTijolo, string> = {
  amarelo: "text-tinta",
  azul: "text-papel",
  vermelho: "text-tinta",
  verde: "text-tinta",
  ceu: "text-tinta",
};

/** Cor do ícone sobre o tom forte: ícone é gráfico (pede 3:1), então o branco serve também no vermelho e no verde. */
export const ICONE_NO_FORTE: Record<CorTijolo, string> = {
  amarelo: "text-tinta",
  azul: "text-papel",
  vermelho: "text-papel",
  verde: "text-papel",
  ceu: "text-tinta",
};

/** A cor como valor CSS, para preencher SVG. */
export const VALOR_DA_COR: Record<CorTijolo, string> = {
  amarelo: "var(--color-amarelo)",
  azul: "var(--color-azul)",
  vermelho: "var(--color-vermelho)",
  verde: "var(--color-verde)",
  ceu: "var(--color-ceu)",
};

/** Limita um valor de progresso entre 0 e 1 (NaN e infinito viram 0). */
export function limitarProgresso(valor: number): number {
  if (!Number.isFinite(valor)) return 0;
  return Math.min(1, Math.max(0, valor));
}
