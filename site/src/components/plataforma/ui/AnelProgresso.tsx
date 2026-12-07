import type { ReactNode } from "react";
import type { CorTijolo } from "@/curso/tipos";
import { limitarProgresso, VALOR_DA_COR } from "./cores";

type Props = {
  /** De 0 a 1. */
  valor: number;
  /** Lado em pixels. */
  tamanho?: number;
  cor?: CorTijolo;
  /** Vai no miolo do anel. Sem children, mostra a porcentagem. */
  children?: ReactNode;
  /**
   * Extra opcional (fora do contrato): com rótulo, o anel vira um progressbar com nome para leitores
   * de tela. Sem ele, o texto do miolo é o equivalente em texto e o desenho fica escondido.
   */
  rotulo?: string;
};

// Medidas no viewBox de 100: a faixa colorida vai do raio 31 ao 46,5, entre duas bordas de tinta.
const RAIO_FAIXA = 38.75;
const LARGURA_FAIXA = 15.5;
const CIRCUNFERENCIA = 2 * Math.PI * RAIO_FAIXA;

/** Ponto na borda do anel, no ângulo da fração (0 = meio-dia, sentido horário). */
function ponto(fracao: number, raio: number) {
  const angulo = fracao * 2 * Math.PI - Math.PI / 2;
  return { x: 50 + raio * Math.cos(angulo), y: 50 + raio * Math.sin(angulo) };
}

/** Anel de progresso em SVG, com a mesma borda de tinta e sombra dura dos tijolos. */
export function AnelProgresso({ valor, tamanho = 120, cor = "verde", children, rotulo }: Props) {
  const fracao = limitarProgresso(valor);
  const percentual = Math.round(fracao * 100);
  const comDivisoria = fracao > 0 && fracao < 1;
  const inicioDentro = ponto(0, 31);
  const inicioFora = ponto(0, 46.5);
  const fimDentro = ponto(fracao, 31);
  const fimFora = ponto(fracao, 46.5);

  const acessibilidade = rotulo
    ? {
        role: "progressbar" as const,
        "aria-label": rotulo,
        "aria-valuenow": percentual,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuetext": `${percentual}%`,
      }
    : {};

  return (
    <div
      {...acessibilidade}
      className="relative inline-grid shrink-0 place-items-center"
      style={{ width: tamanho, height: tamanho }}
    >
      <svg
        viewBox="0 0 100 100"
        aria-hidden="true"
        focusable="false"
        className="absolute inset-0 size-full overflow-visible"
        style={{ filter: "drop-shadow(4px 4px 0 var(--color-tinta))" }}
      >
        <circle cx="50" cy="50" r="46.5" fill="var(--color-papel)" />
        <circle cx="50" cy="50" r={RAIO_FAIXA} fill="none" stroke="var(--color-chao)" strokeWidth={LARGURA_FAIXA} />
        {fracao > 0 && (
          <circle
            cx="50"
            cy="50"
            r={RAIO_FAIXA}
            fill="none"
            stroke={VALOR_DA_COR[cor]}
            strokeWidth={LARGURA_FAIXA}
            strokeDasharray={CIRCUNFERENCIA}
            strokeDashoffset={CIRCUNFERENCIA * (1 - fracao)}
            transform="rotate(-90 50 50)"
          />
        )}
        <g stroke="var(--color-tinta)" strokeWidth={3} vectorEffect="non-scaling-stroke" fill="none">
          {comDivisoria && (
            <>
              <line x1={inicioDentro.x} y1={inicioDentro.y} x2={inicioFora.x} y2={inicioFora.y} vectorEffect="non-scaling-stroke" />
              <line x1={fimDentro.x} y1={fimDentro.y} x2={fimFora.x} y2={fimFora.y} vectorEffect="non-scaling-stroke" />
            </>
          )}
          <circle cx="50" cy="50" r="46.5" vectorEffect="non-scaling-stroke" />
          <circle cx="50" cy="50" r="31" vectorEffect="non-scaling-stroke" />
        </g>
      </svg>
      <div className="relative grid place-items-center text-center leading-tight">
        {children ?? (
          // 17% do lado: "100%" na fonte larga ainda cabe dentro do miolo, com folga.
          <span className="titulo-display" style={{ fontSize: Math.max(11, Math.round(tamanho * 0.17)) }}>
            {percentual}%
          </span>
        )}
      </div>
    </div>
  );
}
