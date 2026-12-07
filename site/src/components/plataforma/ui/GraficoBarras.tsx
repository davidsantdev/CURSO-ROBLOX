type Dado = { rotulo: string; valor: number; destaque?: boolean; dica?: string };

type Props = {
  dados: Dado[];
  /** Unidade dos valores, ex.: "min" ou "aulas". Aparece no canto do gráfico e na tabela. */
  unidade: string;
  /** Use sobre o cartão escuro (bg-estudio). */
  escuro?: boolean;
  /** Altura da área das barras, em pixels. */
  altura?: number;
};

const numero = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });

// Espaço reservado em cima de cada barra para o número.
const ESPACO_DO_NUMERO = "1.5rem";

/**
 * Gráfico de barras só com CSS. O desenho é escondido dos leitores de tela, que recebem uma
 * tabela com os mesmos dados. A barra em destaque (ex.: hoje) é amarela e tem o rótulo marcado,
 * para a cor não ser o único sinal.
 */
export function GraficoBarras({ dados, unidade, escuro = false, altura = 176 }: Props) {
  const maximo = Math.max(0, ...dados.map((d) => d.valor));
  const colunas = { gridTemplateColumns: `repeat(${Math.max(1, dados.length)}, minmax(0, 1fr))` };
  // Com muitas barras (12 semanas, 12 módulos), o vão encolhe para sobrar lugar para os rótulos.
  const vao = dados.length > 8 ? "gap-1 sm:gap-1.5" : "gap-1.5 sm:gap-2.5";

  const corTextoFraco = escuro ? "text-[#b9bfdc]" : "text-tinta-suave";
  const corBorda = escuro ? "border-sombra-estudio" : "border-tinta";
  const corGuia = escuro ? "border-white/12" : "border-tinta/12";

  return (
    <figure className="min-w-0">
      <div aria-hidden="true">
        <p className={`mb-1 font-mono text-[0.75rem] ${corTextoFraco}`}>{unidade}</p>
        <div className="relative" style={{ height: altura }}>
          {/* Linhas de guia na metade e no topo da escala */}
          {[0.5, 1].map((nivel) => (
            <div
              key={nivel}
              className={`absolute inset-x-0 border-t-2 border-dashed ${corGuia}`}
              style={{ bottom: `calc((100% - ${ESPACO_DO_NUMERO}) * ${nivel})` }}
            />
          ))}
          <div className={`relative grid h-full ${vao}`} style={colunas}>
            {dados.map((dado, i) => {
              const fracao = maximo > 0 ? Math.max(0, dado.valor) / maximo : 0;
              return (
                <div key={i} title={dado.dica} className="flex h-full min-w-0 flex-col items-center justify-end">
                  <span
                    className={`mb-1 font-mono text-[0.75rem] leading-5 font-semibold ${
                      dado.destaque ? (escuro ? "text-amarelo" : "text-tinta") : corTextoFraco
                    }`}
                  >
                    {numero.format(dado.valor)}
                  </span>
                  <div
                    className={`w-full max-w-11 rounded-t-lg border-3 border-b-0 ${corBorda} ${
                      dado.destaque ? "bg-amarelo" : "bg-azul"
                    } ${dado.valor > 0 ? "" : "opacity-40"}`}
                    style={{
                      height: `calc((100% - ${ESPACO_DO_NUMERO}) * ${fracao})`,
                      minHeight: dado.valor > 0 ? 8 : 3,
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>
        <div className={`h-0.75 rounded-full ${escuro ? "bg-sombra-estudio" : "bg-tinta"}`} />
        <div className={`mt-2 grid ${vao}`} style={colunas}>
          {dados.map((dado, i) => (
            // Rótulo mais largo que a coluna não vira "S…": fica centrado e avança sobre o vão.
            <span key={i} className="flex min-w-0 justify-center">
              <span
                className={`rounded-full text-[0.75rem] leading-5 whitespace-nowrap sm:text-[0.8125rem] ${
                  dado.destaque ? "bg-amarelo px-1 font-bold text-tinta sm:px-1.5" : `font-semibold ${corTextoFraco}`
                }`}
              >
                {dado.rotulo}
              </span>
            </span>
          ))}
        </div>
      </div>

      <table className="sr-only">
        <caption>Valores em {unidade}</caption>
        <tbody>
          {dados.map((dado, i) => (
            <tr key={i}>
              <th scope="row">{dado.rotulo}</th>
              <td>
                {numero.format(dado.valor)} {unidade}
                {dado.dica ? `. ${dado.dica}` : ""}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
