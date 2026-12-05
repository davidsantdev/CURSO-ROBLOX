import { IconeMais } from "@/components/Icones";
import { duvidas, site } from "@/conteudo";

export function Duvidas() {
  return (
    <section id="duvidas" aria-labelledby="duvidas-titulo" className="border-y-3 border-tinta bg-papel py-20 lg:py-28">
      <div className="recipiente grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="duvidas-titulo" className="titulo-secao text-[clamp(2.2rem,4.4vw,3.5rem)]">
            Dúvidas frequentes
          </h2>
          <p className="mt-5 text-lg text-tinta-suave">
            Não achou sua resposta? Escreva para{" "}
            <a className="link text-tinta" href={`mailto:${site.emailContato}`}>
              {site.emailContato}
            </a>
            .
          </p>
        </div>

        <div className="border-t-3 border-tinta">
          {duvidas.map((duvida) => (
            <details key={duvida.pergunta} className="group border-b-3 border-tinta">
              <summary className="titulo-bloco flex cursor-pointer items-center justify-between gap-6 py-5 text-lg sm:text-xl">
                {duvida.pergunta}
                <IconeMais className="size-8 shrink-0" />
              </summary>
              <p className="pr-12 pb-6 text-tinta-suave">{duvida.resposta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
