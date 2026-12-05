import { CenaHeroCarregador } from "@/components/3d/CenaHeroCarregador";
import { IconeCheck } from "@/components/Icones";
import { garantiasHero, site } from "@/conteudo";

export function Hero() {
  return (
    <section className="pinos border-b-3 border-tinta">
      <div className="recipiente grid items-center gap-10 pt-10 pb-14 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12 lg:pt-16 lg:pb-20">
        <div>
          <h1 className="titulo-display text-[clamp(2.6rem,5.3vw,4.75rem)]">{site.titulo}</h1>
          <p className="mt-6 max-w-[34rem] text-lg text-tinta-suave sm:text-xl">{site.subtitulo}</p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href={site.linkInscricao} className="botao">
              {site.textoBotao}
            </a>
            <a href="#conteudo" className="botao botao-claro">
              Ver o conteúdo
            </a>
          </div>

          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2.5">
            {garantiasHero.map((item) => (
              <li key={item} className="flex items-center gap-2.5 font-semibold">
                <IconeCheck className="size-6 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="tijolo relative aspect-[4/4.7] overflow-hidden bg-[linear-gradient(180deg,#e1ecfc_0%,var(--color-ceu)_100%)] sm:aspect-[4/3.2] lg:aspect-[1/1]">
          <CenaHeroCarregador />
        </div>
      </div>
    </section>
  );
}
