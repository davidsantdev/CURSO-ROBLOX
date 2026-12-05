import type { CorTijolo } from "@/curso/tipos";
import { FUNDO_FORTE, TEXTO_NO_FORTE } from "./cores";

type Props = { nome: string; cor: CorTijolo; tamanho?: "p" | "m" | "g" };

const TAMANHOS = {
  p: "size-9 rounded-[9px] border-2 text-[0.875rem] shadow-[2px_2px_0_var(--color-tinta)]",
  m: "size-11 rounded-[11px] border-3 text-base shadow-[3px_3px_0_var(--color-tinta)]",
  g: "size-[4.5rem] rounded-[16px] border-3 text-[1.75rem] shadow-[4px_4px_0_var(--color-tinta)]",
};

/** Iniciais do primeiro e do último nome ("Ana Clara Souza" vira "AS"). Ignora números e símbolos. */
export function iniciais(nome: string): string {
  const partes = nome
    .split(/\s+/)
    .map((parte) => parte.match(/\p{L}/u)?.[0])
    .filter((letra): letra is string => Boolean(letra));
  if (partes.length === 0) return "?";
  const letras = partes.length === 1 ? partes[0] : partes[0] + partes[partes.length - 1];
  return letras.toLocaleUpperCase("pt-BR");
}

/** As iniciais do aluno num tijolo da cor que ele escolheu no perfil. */
export function Avatar({ nome, cor, tamanho = "m" }: Props) {
  return (
    <span
      role="img"
      aria-label={nome}
      title={nome}
      className={`inline-grid shrink-0 place-items-center border-tinta leading-none font-extrabold select-none [font-variation-settings:'wdth'_110] ${TAMANHOS[tamanho]} ${FUNDO_FORTE[cor]} ${TEXTO_NO_FORTE[cor]}`}
    >
      {iniciais(nome)}
    </span>
  );
}
