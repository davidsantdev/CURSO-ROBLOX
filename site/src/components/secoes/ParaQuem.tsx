import { IconeCheck, IconeX } from "@/components/Icones";
import { paraQuem } from "@/conteudo";

export function ParaQuem() {
  return (
    <section aria-labelledby="para-quem-titulo" className="border-y-3 border-tinta bg-papel py-20 lg:py-28">
      <div className="recipiente">
        <h2 id="para-quem-titulo" className="titulo-secao text-[clamp(2.2rem,4.4vw,3.5rem)]">
          Para quem é este curso
        </h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-8">
          <div className="tijolo bg-verde-claro p-7 sm:p-9">
            <h3 className="titulo-bloco text-2xl">É para você se</h3>
            <ul className="mt-6 space-y-4">
              {paraQuem.sim.map((item) => (
                <li key={item} className="flex gap-3.5 text-lg">
                  <IconeCheck className="mt-0.5 size-6 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[14px] border-3 border-dashed border-tinta p-7 sm:p-9">
            <h3 className="titulo-bloco text-2xl">Não é para você se</h3>
            <ul className="mt-6 space-y-4">
              {paraQuem.nao.map((item) => (
                <li key={item} className="flex gap-3.5 text-lg">
                  <IconeX className="mt-0.5 size-6 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
