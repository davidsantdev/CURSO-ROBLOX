import { ExemplosIA } from "@/components/ExemplosIA";

export function DemoIA() {
  return (
    <section aria-labelledby="demo-titulo" className="bg-estudio py-20 text-papel lg:py-28">
      <div className="recipiente">
        <div className="max-w-[46rem]">
          <h2 id="demo-titulo" className="titulo-secao text-[clamp(2.2rem,4.4vw,3.5rem)]">
            Você pede em português, a IA escreve em Luau
          </h2>
          <p className="mt-5 text-lg text-[#b9bfdc]">
            Luau é a linguagem dos jogos do Roblox. No curso, cada código vem com a explicação. Escolha um
            exemplo e clique nas notas para ver o que cada parte faz.
          </p>
        </div>
        <ExemplosIA />
      </div>
    </section>
  );
}
