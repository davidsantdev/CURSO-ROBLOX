import { VitrineCarregador } from "@/components/3d/VitrineCarregador";
import { modelo3D, passos3D } from "@/conteudo";

export function Personagens3D() {
  return (
    <section aria-labelledby="p3d-titulo" className="border-b-3 border-tinta bg-ceu py-20 lg:py-28">
      <div className="recipiente grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 id="p3d-titulo" className="titulo-secao text-[clamp(2.2rem,4.4vw,3.5rem)]">
            Personagens 3D criados com IA
          </h2>
          <p className="mt-5 text-lg text-tinta-suave">
            Com ferramentas como a Tripo, você descreve um personagem ou envia um desenho e recebe um modelo
            3D. No curso, você aprende a deixar esse modelo leve, dar movimento a ele e usar dentro do seu
            jogo.
          </p>

          <ol className="mt-8 space-y-3">
            {passos3D.map((passo, i) => (
              <li key={passo} className="flex items-center gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg border-3 border-tinta bg-papel font-mono font-semibold">
                  {i + 1}
                </span>
                <span className="font-semibold">{passo}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="tijolo relative aspect-square overflow-hidden bg-[radial-gradient(circle_at_50%_38%,#ffffff_0%,#eef3fb_55%,#dce6f5_100%)] sm:aspect-[4/3.4] lg:aspect-[1/1.02]">
          <VitrineCarregador />
          <p className="pointer-events-none absolute bottom-4 left-4 rounded-full border-3 border-tinta bg-papel px-3.5 py-1.5 text-[0.875rem] font-semibold">
            {modelo3D.url ? "Arraste para girar" : "Robô de demonstração. Arraste para girar."}
          </p>
        </div>
      </div>
    </section>
  );
}
