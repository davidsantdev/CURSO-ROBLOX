import { oferta, site } from "@/conteudo";

// Pirâmide de tijolos: cada linha é uma fileira, de cima para baixo.
const FILEIRAS = [["bg-verde"], ["bg-azul", "bg-vermelho"], ["bg-papel", "bg-amarelo-claro", "bg-azul"]];

function Pilha() {
  return (
    <div aria-hidden="true" className="flex shrink-0 flex-col items-center gap-2.5">
      {FILEIRAS.map((fileira, i) => (
        <div key={i} className="flex gap-2.5">
          {fileira.map((cor, j) => (
            <div key={j} className="relative pt-2.5">
              <div className={`absolute top-0.5 left-3 h-3 w-8 rounded-t-[5px] border-3 border-b-0 border-tinta ${cor}`} />
              <div className={`absolute top-0.5 right-3 h-3 w-8 rounded-t-[5px] border-3 border-b-0 border-tinta ${cor}`} />
              <div className={`h-14 w-24 rounded-lg border-3 border-tinta shadow-[4px_4px_0_var(--color-tinta)] sm:h-16 sm:w-28 ${cor}`} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function ChamadaFinal() {
  return (
    <section aria-labelledby="final-titulo" className="bg-amarelo py-20 lg:py-28">
      <div className="recipiente flex flex-col gap-14 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-[44rem]">
          <h2 id="final-titulo" className="titulo-display text-[clamp(2.6rem,6vw,5rem)]">
            Seu primeiro jogo começa com um bloco.
          </h2>
          <p className="mt-6 max-w-[34rem] text-lg sm:text-xl">
            Entre hoje, faça as primeiras aulas e veja se o curso é para você. Você tem{" "}
            {oferta.garantiaDias} dias de garantia para decidir.
          </p>
          <a href={site.linkInscricao} className="botao botao-claro mt-8 text-lg">
            {site.textoBotao}
          </a>
        </div>
        <Pilha />
      </div>
    </section>
  );
}
