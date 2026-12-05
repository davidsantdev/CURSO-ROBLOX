import type { CSSProperties } from "react";
import { etapas } from "@/conteudo";

const CORES = [
  "bg-amarelo",
  "bg-azul text-papel",
  "bg-vermelho text-papel",
  "bg-verde text-papel",
  "bg-papel",
];

export function ComoFunciona() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="como-titulo"
      className="border-y-3 border-tinta bg-papel py-20 lg:py-28"
    >
      <div className="recipiente">
        <div className="max-w-[44rem]">
          <h2 id="como-titulo" className="titulo-secao text-[clamp(2.2rem,4.4vw,3.5rem)]">
            Como funciona
          </h2>
          <p className="mt-5 text-lg text-tinta-suave">
            Cada etapa é um degrau. No último, seu jogo está publicado e você sabe como ele funciona por
            dentro.
          </p>
        </div>

        {/* No computador, os cartões sobem como uma escada. */}
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-5 lg:items-start lg:gap-4">
          {etapas.map((etapa, i) => (
            <li
              key={etapa.titulo}
              className="lg:mt-(--degrau)"
              style={{ "--degrau": `${(etapas.length - 1 - i) * 2.75}rem` } as CSSProperties}
            >
              <div className="tijolo-leve h-full bg-chao p-5">
                <span
                  className={`grid size-11 place-items-center rounded-lg border-3 border-tinta font-mono text-lg font-semibold ${CORES[i % CORES.length]}`}
                >
                  {i + 1}
                </span>
                <h3 className="titulo-bloco mt-4 text-xl">{etapa.titulo}</h3>
                <p className="mt-2 text-base text-tinta-suave">{etapa.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
