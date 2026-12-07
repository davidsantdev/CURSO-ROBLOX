import { IconeCheck } from "@/components/Icones";
import { itensOferta, oferta, site } from "@/conteudo";

export function Oferta() {
  return (
    <section
      id="oferta"
      aria-labelledby="oferta-titulo"
      className="pinos-claros border-y-3 border-tinta bg-azul py-20 lg:py-28"
    >
      <div className="recipiente">
        <h2 id="oferta-titulo" className="titulo-secao max-w-[40rem] text-[clamp(2.2rem,4.6vw,3.6rem)] text-papel">
          Comece a criar seu jogo hoje
        </h2>

        <div className="tijolo mt-10 grid overflow-hidden lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="p-7 sm:p-10">
            <h3 className="titulo-bloco text-2xl">O que está incluído</h3>
            <ul className="mt-6 space-y-4">
              {itensOferta.map((item) => (
                <li key={item} className="flex gap-3.5 text-lg">
                  <IconeCheck className="mt-0.5 size-6 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col border-t-3 border-tinta bg-amarelo p-7 sm:p-10 lg:border-t-0 lg:border-l-3">
            <p className="font-semibold">Inscrição completa</p>
            <p className="titulo-display mt-3 text-[clamp(3.2rem,6vw,4.5rem)]">{oferta.preco}</p>
            <p className="mt-3 text-lg font-semibold">{oferta.parcelamento}</p>
            <a href={site.linkInscricao} className="botao botao-claro mt-8 w-full text-lg">
              {site.textoBotao}
            </a>
            <p className="mt-4 text-[0.95rem]">
              Pagamento seguro pela Cakto, por {oferta.formasDePagamento}. No Pix e no cartão, o acesso é liberado
              na hora e o link também chega no seu e-mail.
            </p>
          </div>
        </div>

        <div className="tijolo mt-8 flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:gap-7 sm:p-8">
          <div className="grid size-24 shrink-0 place-items-center rounded-xl border-3 border-tinta bg-verde text-papel">
            <p className="text-center leading-none">
              <span className="titulo-display block text-5xl">{oferta.garantiaDias}</span>
              <span className="text-sm font-bold">dias</span>
            </p>
          </div>
          <div>
            <h3 className="titulo-bloco text-2xl">Garantia de {oferta.garantiaDias} dias</h3>
            <p className="mt-2 max-w-[48rem] text-tinta-suave">
              Entre, assista às aulas e teste com calma. Se mudar de ideia, é só pedir o reembolso
              pelo e-mail em até {oferta.garantiaDias} dias e devolvemos 100% do valor.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
