import { site } from "@/conteudo";

/** Um tijolo amarelo com dois pinos, ao lado do nome da marca. */
export function Logo({ claro = false }: { claro?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${claro ? "text-papel" : "text-tinta"}`}>
      <svg viewBox="0 0 40 32" aria-hidden="true" className="h-7 w-auto shrink-0">
        <rect x="8" y="3" width="9" height="7" rx="1.5" fill="#ffc93c" stroke="#151936" strokeWidth="2.5" />
        <rect x="23" y="3" width="9" height="7" rx="1.5" fill="#ffc93c" stroke="#151936" strokeWidth="2.5" />
        <rect x="2" y="8.5" width="36" height="20.5" rx="3.5" fill="#ffc93c" stroke="#151936" strokeWidth="2.5" />
      </svg>
      <span className="titulo-bloco text-[1.1875rem] leading-none whitespace-nowrap">{site.marca}</span>
    </span>
  );
}
