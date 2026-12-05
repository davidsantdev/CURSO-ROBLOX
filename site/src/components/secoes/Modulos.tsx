import { IconeMais } from "@/components/Icones";
import { modulos, projetos, site } from "@/conteudo";

const CORES = [
  "bg-amarelo",
  "bg-azul text-papel",
  "bg-vermelho text-papel",
  "bg-verde text-papel",
];

const totalAulas = modulos.reduce((soma, modulo) => soma + modulo.aulas.length, 0);

export function Modulos() {
  return (
    <section id="conteudo" aria-labelledby="modulos-titulo" className="py-20 lg:py-28">
      <div className="recipiente grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="modulos-titulo" className="titulo-secao text-[clamp(2.2rem,4.4vw,3.5rem)]">
            O que você vai aprender
          </h2>
          <p className="mt-5 text-lg text-tinta-suave">
            {modulos.length} módulos e {totalAulas} aulas. Primeiro a base, depois {projetos.length} jogos
            construídos do zero e, no fim, como publicar e monetizar.
          </p>
          <a href={site.linkInscricao} className="botao mt-8">
            {site.textoBotao}
          </a>
        </div>

        <ol className="tijolo divide-y-3 divide-tinta overflow-hidden">
          {modulos.map((modulo, i) => (
            <li key={modulo.titulo}>
              <details className="group" open={i === 0}>
                <summary className="flex cursor-pointer items-center gap-4 px-5 py-4 hover:bg-chao/60 sm:gap-5 sm:px-7 sm:py-5">
                  <span
                    className={`grid size-11 shrink-0 place-items-center rounded-lg border-3 border-tinta font-mono font-semibold ${CORES[i % CORES.length]}`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="titulo-bloco flex-1 text-lg sm:text-xl">{modulo.titulo}</span>
                  <span className="hidden text-[0.95rem] text-tinta-suave sm:inline">
                    {modulo.aulas.length} aulas
                  </span>
                  <IconeMais className="size-8 shrink-0" />
                </summary>
                <ul className="space-y-2 px-5 pb-6 pl-[5rem] sm:pl-[6.25rem]">
                  {modulo.aulas.map((aula) => (
                    <li key={aula} className="flex gap-3 text-tinta-suave">
                      <span aria-hidden="true" className="mt-[0.62em] size-2 shrink-0 rounded-[2px] bg-tinta" />
                      {aula}
                    </li>
                  ))}
                </ul>
              </details>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
