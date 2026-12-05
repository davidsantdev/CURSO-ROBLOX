import Image from "next/image";
import { professor } from "@/conteudo";

export function Professor() {
  return (
    <section aria-labelledby="professor-titulo" className="py-20 lg:py-28">
      <div className="recipiente">
        <div className="tijolo grid overflow-hidden sm:grid-cols-[15rem_1fr] lg:grid-cols-[20rem_1fr]">
          <div className="relative aspect-square border-b-3 border-tinta bg-amarelo-claro sm:aspect-auto sm:min-h-[15rem] sm:border-r-3 sm:border-b-0">
            {professor.foto ? (
              <Image
                src={professor.foto}
                alt={`Foto de ${professor.nome}`}
                fill
                sizes="(min-width: 64rem) 20rem, (min-width: 40rem) 15rem, 100vw"
                className="object-cover"
              />
            ) : (
              <p className="grid h-full place-items-center p-6 text-center font-semibold text-tinta-suave">
                Foto do professor
              </p>
            )}
          </div>

          <div className="p-7 sm:p-10">
            <h2 id="professor-titulo" className="font-semibold text-tinta-suave">
              Quem ensina
            </h2>
            <p className="titulo-secao mt-2 text-[clamp(1.9rem,3.4vw,2.75rem)]">{professor.nome}</p>
            <p className="mt-5 max-w-[40rem] text-lg text-tinta-suave">{professor.bio}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
