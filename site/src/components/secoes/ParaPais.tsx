import { AcoesPais } from "@/components/AcoesPais";
import { pais, site } from "@/conteudo";

export function ParaPais() {
  return (
    <section id="pais" aria-labelledby="pais-titulo" className="py-20 lg:py-28">
      <div className="recipiente grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-16">
        <div>
          <h2 id="pais-titulo" className="titulo-secao text-[clamp(2.2rem,4.4vw,3.5rem)]">
            {pais.titulo}
          </h2>
          <p className="mt-5 text-lg text-tinta-suave">{pais.texto}</p>

          <dl className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {pais.fatos.map((fato) => (
              <div key={fato.titulo} className="border-t-3 border-tinta pt-4">
                <dt className="titulo-bloco text-lg">{fato.titulo}</dt>
                <dd className="mt-1.5 text-base text-tinta-suave">{fato.texto}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="tijolo p-6 sm:p-8">
          <p className="font-semibold text-tinta-suave">Mensagem pronta para enviar</p>
          <blockquote className="mt-4 rounded-[12px] border-3 border-tinta bg-verde-claro p-5 text-lg leading-relaxed">
            {pais.mensagem}
          </blockquote>
          <p className="mt-3 text-[0.95rem] text-tinta-suave">O link desta página vai junto com a mensagem.</p>
          <AcoesPais mensagem={pais.mensagem} assunto={`Curso: ${site.titulo}`} />
        </div>
      </div>
    </section>
  );
}
