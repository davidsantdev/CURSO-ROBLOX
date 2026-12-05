import { resumo } from "@/conteudo";

const CORES = ["bg-amarelo", "bg-azul", "bg-vermelho", "bg-verde"];

export function Resumo() {
  return (
    <section aria-labelledby="resumo-titulo" className="py-16 sm:py-20 lg:py-24">
      <div className="recipiente grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-12">
        <div>
          <h2 id="resumo-titulo" className="titulo-secao text-[clamp(2rem,3.6vw,2.9rem)]">
            O curso em um minuto
          </h2>
          <p className="mt-4 max-w-[24rem] text-tinta-suave">
            Sem tempo agora? Estas quatro respostas resumem tudo.
          </p>
        </div>

        <dl className="tijolo divide-y-3 divide-tinta">
          {resumo.map((item, i) => (
            <div
              key={item.titulo}
              className="grid gap-1.5 px-6 py-5 sm:grid-cols-[12rem_1fr] sm:gap-6 sm:px-8 sm:py-6"
            >
              <dt className="titulo-bloco flex items-center gap-3 text-lg">
                <span
                  aria-hidden="true"
                  className={`size-3.5 shrink-0 rounded-[3px] border-2 border-tinta ${CORES[i % CORES.length]}`}
                />
                {item.titulo}
              </dt>
              <dd className="text-tinta-suave">{item.texto}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
