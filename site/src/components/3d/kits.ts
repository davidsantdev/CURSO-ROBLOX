import type { Projeto } from "@/conteudo";
import { CORES } from "./cores";
import type { Acessorio } from "./RoboPadrao";

/**
 * CENÁRIOS DOS JOGOS DO CURSO
 *
 * Cada jogo vira uma maquete 3D montada só com blocos, em cima de um chão de 7 x 5.
 * São ilustrações: quando houver um vídeo do jogo de verdade, ele entra no lugar
 * (campo "video" em src/conteudo.ts).
 */

type Vetor = [number, number, number];

export type Peca = {
  forma: "caixa" | "cilindro" | "esfera" | "toro";
  /**
   * caixa: [largura, altura, profundidade]
   * cilindro: [raio de cima, raio de baixo, altura, lados] (raio de cima 0 vira um cone)
   * esfera: [raio]
   * toro: [raio, espessura]
   */
  medidas: number[];
  pos: Vetor;
  cor: string;
  rot?: Vetor;
  escala?: Vetor;
  /** Cor chapada, sem sombra nem contorno: lasers, lava, telas. */
  brilha?: boolean;
  contorno?: boolean;
  /**
   * gira: em volta do eixo vertical; flutua: sobe e desce; balanca: inclina para os lados;
   * passa: corre para a frente e volta ao fundo (linhas de velocidade); pulsa: engorda e afina.
   */
  anim?: "gira" | "flutua" | "balanca" | "passa" | "pulsa";
};

export type Figura = {
  pos: Vetor;
  rotY: number;
  acessorio?: Acessorio;
  cor?: string;
  blaster?: boolean;
};

export type Kit = {
  chao: string;
  /** Ponto para onde a câmera olha. */
  alvo: Vetor;
  pecas: Peca[];
  personagens: Figura[];
  descricao: string;
};

const caixa = (medidas: Vetor, pos: Vetor, cor: string, extra: Partial<Peca> = {}): Peca => ({
  forma: "caixa",
  medidas,
  pos,
  cor,
  ...extra,
});

const cilindro = (
  [raioCima, raioBaixo, altura, lados = 16]: number[],
  pos: Vetor,
  cor: string,
  extra: Partial<Peca> = {},
): Peca => ({ forma: "cilindro", medidas: [raioCima, raioBaixo, altura, lados], pos, cor, ...extra });

const esfera = (raio: number, pos: Vetor, cor: string, extra: Partial<Peca> = {}): Peca => ({
  forma: "esfera",
  medidas: [raio],
  pos,
  cor,
  ...extra,
});

const C = {
  areia: "#efcd8c",
  madeira: "#bd7a43",
  fachada: "#d4935a",
  madeiraEscura: "#7a4a2a",
  cavalo: "#a0663a",
  cacto: "#2f9e5e",
  grama: "#b9e08a",
  folha: "#1f9a5f",
  dino: "#ffb03c",
  lago: "#6bb6f2",
  pedra: "#9a8877",
  lava: "#ff7a3d",
  fumaca: "#cfd4de",
  asfalto: "#3b405e",
  piso: "#d3dae6",
  zonaVermelha: "#ffd9d1",
  zonaAzul: "#d6e2ff",
  laser: "#66e3ff",
  ovo: "#fff4d6",
  ovoAzul: "#d3e4ff",
};

/** Ponto de exclamação de missão, flutuando. */
const missao = (x: number, y: number, z: number): Peca[] => [
  caixa([0.14, 0.4, 0.14], [x, y + 0.32, z], CORES.amarelo, { anim: "flutua" }),
  caixa([0.14, 0.14, 0.14], [x, y, z], CORES.amarelo, { anim: "flutua" }),
];

const faroeste: Kit = {
  chao: C.areia,
  alvo: [0, 0.8, 0],
  descricao:
    "Ilustração 3D do jogo de faroeste: um saloon, uma caixa d'água, um cavalo selado, cactos e o robô de chapéu de caubói.",
  pecas: [
    // saloon
    caixa([2.4, 1.6, 1.4], [-1.9, 0.8, -1.6], C.madeira),
    caixa([2.7, 2.3, 0.14], [-1.9, 1.15, -0.84], C.fachada),
    caixa([1.5, 0.38, 0.06], [-1.9, 1.95, -0.75], CORES.amarelo),
    caixa([0.55, 0.85, 0.05], [-1.9, 0.425, -0.76], C.madeiraEscura),
    caixa([0.42, 0.36, 0.05], [-2.75, 0.95, -0.76], "#c9ddf7"),
    caixa([0.42, 0.36, 0.05], [-1.05, 0.95, -0.76], "#c9ddf7"),
    caixa([2.7, 0.08, 0.62], [-1.9, 1.42, -0.5], CORES.vermelho, { rot: [0.14, 0, 0] }),
    cilindro([0.05, 0.05, 1.4, 8], [-3.15, 0.7, -0.24], C.madeiraEscura),
    cilindro([0.05, 0.05, 1.4, 8], [-0.65, 0.7, -0.24], C.madeiraEscura),
    ...missao(-1.9, 2.55, -0.75),

    // caixa d'água
    ...[
      [2.15, -1.75],
      [2.75, -1.75],
      [2.15, -1.15],
      [2.75, -1.15],
    ].map(([x, z]) => cilindro([0.05, 0.05, 1.7, 8], [x, 0.85, z], C.madeiraEscura)),
    cilindro([0.55, 0.55, 0.75, 20], [2.45, 2.05, -1.45], C.madeira),
    cilindro([0, 0.62, 0.42, 20], [2.45, 2.64, -1.45], CORES.vermelho),

    // cacto
    cilindro([0.17, 0.17, 1.3, 10], [2.7, 0.65, 1.5], C.cacto),
    cilindro([0.1, 0.1, 0.32, 8], [2.9, 0.6, 1.5], C.cacto, { rot: [0, 0, Math.PI / 2] }),
    cilindro([0.1, 0.1, 0.45, 8], [3.06, 0.8, 1.5], C.cacto),
    cilindro([0.1, 0.1, 0.32, 8], [2.5, 0.82, 1.5], C.cacto, { rot: [0, 0, Math.PI / 2] }),
    cilindro([0.1, 0.1, 0.36, 8], [2.34, 0.98, 1.5], C.cacto),

    // barris e uma bola de feno rolando
    cilindro([0.24, 0.24, 0.5, 14], [-0.35, 0.25, -0.35], C.madeira),
    cilindro([0.24, 0.24, 0.5, 14], [0.2, 0.25, -0.6], C.madeira),
    esfera(0.22, [-1.4, 0.22, 1.6], "#c9a46a", { anim: "gira" }),

    // cavalo
    ...[
      [1.2, -0.25],
      [1.2, 0.05],
      [2.0, -0.25],
      [2.0, 0.05],
    ].map(([x, z]) => caixa([0.13, 0.55, 0.13], [x, 0.275, z], C.cavalo)),
    caixa([1.0, 0.42, 0.44], [1.6, 0.76, -0.1], C.cavalo),
    caixa([0.24, 0.6, 0.28], [1.1, 1.08, -0.1], C.cavalo, { rot: [0, 0, 0.5] }),
    caixa([0.44, 0.24, 0.26], [0.86, 1.33, -0.1], C.cavalo),
    caixa([0.09, 0.42, 0.09], [2.14, 0.72, -0.1], C.madeiraEscura, { rot: [0, 0, -0.35] }),
    caixa([0.38, 0.08, 0.48], [1.6, 1.0, -0.1], CORES.vermelho),
    caixa([0.06, 0.06, 0.02], [0.8, 1.38, 0.035], CORES.tinta, { contorno: false }),
  ],
  personagens: [{ pos: [0.35, 0, 1.0], rotY: 0.5, acessorio: "chapeu", cor: CORES.vermelho }],
};

const arena: Kit = {
  chao: C.piso,
  alvo: [0, 0.75, 0],
  descricao:
    "Ilustração 3D da arena de blasters: dois times, um vermelho e um azul, com capacetes e blasters de laser, atrás de barreiras coloridas, e um placar no alto.",
  pecas: [
    // metade de cada time
    caixa([3.5, 0.1, 5], [-1.75, 0.05, 0], C.zonaVermelha, { contorno: false }),
    caixa([3.5, 0.1, 5], [1.75, 0.05, 0], C.zonaAzul, { contorno: false }),
    caixa([0.1, 0.12, 5], [0, 0.06, 0], CORES.papel, { contorno: false }),

    // torre do meio e barreiras
    caixa([0.9, 1.5, 0.9], [0, 0.75, -1.5], CORES.papel),
    caixa([1.1, 0.15, 1.1], [0, 1.575, -1.5], CORES.amarelo),
    caixa([0.35, 0.8, 1.5], [-1.5, 0.4, 0.3], CORES.vermelho),
    caixa([0.35, 0.8, 1.5], [1.5, 0.4, -0.3], CORES.azul),
    caixa([0.7, 0.7, 0.7], [-2.7, 0.35, -1.7], CORES.amarelo),
    caixa([0.5, 0.5, 0.5], [-2.7, 0.95, -1.7], CORES.papel),
    caixa([0.7, 0.7, 0.7], [2.7, 0.35, 1.7], CORES.amarelo),

    // o disparo do time azul acerta a barreira vermelha
    caixa([3.2, 0.05, 0.05], [0.28, 0.46, 0.9], C.laser, { brilha: true, anim: "pulsa" }),
    esfera(0.13, [-1.3, 0.46, 0.9], CORES.amarelo, { brilha: true, anim: "pulsa" }),

    // placar: 2 a 3
    caixa([0.72, 0.44, 0.1], [-0.37, 2.55, -1.5], CORES.vermelho),
    caixa([0.72, 0.44, 0.1], [0.37, 2.55, -1.5], CORES.azul),
    ...[-0.5, -0.24].map((x) =>
      caixa([0.12, 0.12, 0.02], [x, 2.55, -1.44], CORES.papel, { brilha: true }),
    ),
    ...[0.2, 0.37, 0.54].map((x) =>
      caixa([0.12, 0.12, 0.02], [x, 2.55, -1.44], CORES.papel, { brilha: true }),
    ),
  ],
  personagens: [
    { pos: [2.15, 0.1, 0.6], rotY: -Math.PI / 2, acessorio: "capacete", cor: CORES.azul, blaster: true },
    { pos: [-2.35, 0.1, 0.55], rotY: Math.PI / 2 + 0.3, acessorio: "capacete", cor: CORES.vermelho, blaster: true },
  ],
};

const dinossauros: Kit = {
  chao: C.grama,
  alvo: [0, 0.95, 0],
  descricao:
    "Ilustração 3D da ilha dos dinossauros: um dinossauro pescoçudo, um vulcão soltando fumaça, palmeiras, um lago, um ninho com ovos e o robô com chapéu de explorador.",
  pecas: [
    cilindro([0.85, 0.85, 0.1, 28], [2.5, 0.05, 1.55], C.lago),

    // vulcão
    cilindro([0.32, 1.0, 1.6, 9], [0.7, 0.8, -1.5], C.pedra),
    cilindro([0.3, 0.3, 0.06, 9], [0.7, 1.62, -1.5], C.lava, { brilha: true }),
    esfera(0.15, [0.82, 1.92, -1.45], C.fumaca, { anim: "flutua" }),
    esfera(0.2, [0.58, 2.2, -1.55], C.fumaca, { anim: "flutua" }),
    esfera(0.25, [0.86, 2.55, -1.6], C.fumaca, { anim: "flutua" }),

    // palmeiras
    cilindro([0.09, 0.13, 1.9, 8], [-3.0, 0.95, -1.9], C.madeira),
    cilindro([0.85, 0.06, 0.35, 7], [-3.0, 1.98, -1.9], C.folha),
    cilindro([0.08, 0.12, 1.5, 8], [3.0, 0.75, -1.6], C.madeira),
    cilindro([0.75, 0.06, 0.32, 7], [3.0, 1.58, -1.6], C.folha),

    // dinossauro de pescoço comprido
    ...[
      [-2.1, -0.15],
      [-2.1, 0.35],
      [-1.1, -0.15],
      [-1.1, 0.35],
    ].map(([x, z]) => caixa([0.28, 0.66, 0.28], [x, 0.33, z], C.dino)),
    caixa([1.4, 0.75, 0.8], [-1.6, 1.0, 0.1], C.dino),
    caixa([0.32, 1.5, 0.34], [-0.61, 1.99, 0.1], C.dino, { rot: [0, 0, -0.4] }),
    caixa([0.55, 0.3, 0.36], [-0.2, 2.68, 0.1], C.dino),
    caixa([0.08, 0.08, 0.02], [-0.08, 2.74, 0.29], CORES.tinta, { contorno: false }),
    caixa([0.08, 0.08, 0.02], [-0.08, 2.74, -0.09], CORES.tinta, { contorno: false }),
    cilindro([0, 0.3, 1.1, 6], [-2.85, 0.98, 0.1], C.dino, { rot: [0, 0, Math.PI / 2 + 0.15] }),
    ...[-2.0, -1.6, -1.2].map((x) =>
      cilindro([0, 0.12, 0.24, 4], [x, 1.49, 0.1], CORES.vermelho),
    ),

    // ninho com ovos
    {
      forma: "toro",
      medidas: [0.42, 0.11],
      pos: [0.9, 0.11, 1.45],
      rot: [Math.PI / 2, 0, 0],
      cor: C.madeira,
    },
    esfera(0.2, [0.78, 0.28, 1.4], C.ovo, { escala: [1, 1.3, 1], anim: "balanca" }),
    esfera(0.2, [1.06, 0.28, 1.55], C.ovoAzul, { escala: [1, 1.3, 1], anim: "balanca" }),
  ],
  personagens: [{ pos: [1.9, 0, -0.05], rotY: 0.15, acessorio: "safari", cor: CORES.verde }],
};

// Zebrado das bordas da pista: blocos alternados.
const zebras: Peca[] = [-0.88, 1.48].flatMap((x) =>
  Array.from({ length: 10 }, (_, i) =>
    caixa([0.14, 0.14, 0.5], [x, 0.07, -2.25 + i * 0.5], i % 2 ? CORES.papel : CORES.vermelho, {
      contorno: false,
    }),
  ),
);

// Faixa quadriculada da largada: 2 linhas de 6 quadrados.
const quadriculado: Peca[] = Array.from({ length: 12 }, (_, i) => {
  const coluna = i % 6;
  const linha = Math.floor(i / 6);
  return caixa(
    [0.42, 0.21, 0.08],
    [-0.75 + coluna * 0.42, 1.8 - linha * 0.21, -2.2],
    (coluna + linha) % 2 ? CORES.tinta : CORES.papel,
    { contorno: false },
  );
});

const corrida: Kit = {
  chao: C.grama,
  alvo: [0, 0.7, 0],
  descricao:
    "Ilustração 3D da corrida de velocidade: uma pista com zebras, uma placa de impulso amarela, um loop azul, uma rampa, a faixa quadriculada da largada e o herói com uma faixa vermelha na cabeça.",
  pecas: [
    caixa([2.2, 0.1, 5], [0.3, 0.05, 0], C.asfalto),
    ...zebras,
    ...[-2.2, -1.1, 0, 1.1, 2.2].map((z) =>
      caixa([0.1, 0.02, 0.45], [0.3, 0.11, z], CORES.papel, { contorno: false, anim: "passa" }),
    ),

    // impulso com setas
    caixa([1.0, 0.05, 0.8], [0.3, 0.125, -1.0], CORES.amarelo, { brilha: true }),
    cilindro([0.26, 0.26, 0.04, 3], [0.3, 0.16, -1.15], CORES.tinta, { contorno: false }),
    cilindro([0.26, 0.26, 0.04, 3], [0.3, 0.16, -0.8], CORES.tinta, { contorno: false }),

    // loop e rampa
    { forma: "toro", medidas: [1.1, 0.14], pos: [-2.3, 1.25, -0.6], rot: [0, Math.PI / 2, 0], cor: CORES.azul },
    caixa([1.3, 0.12, 1.2], [2.6, 0.25, -1.3], CORES.amarelo, { rot: [0.45, 0, 0] }),
    caixa([1.3, 0.5, 0.1], [2.6, 0.25, -1.86], "#d5dbe5"),

    // largada
    cilindro([0.07, 0.07, 2.0, 10], [-1.0, 1.0, -2.2], CORES.papel),
    cilindro([0.07, 0.07, 2.0, 10], [1.6, 1.0, -2.2], CORES.papel),
    ...quadriculado,

    // cronômetro flutuando
    cilindro([0.3, 0.3, 0.1, 24], [2.7, 2.1, -0.2], CORES.papel, { rot: [Math.PI / 2, 0, 0], anim: "flutua" }),
    caixa([0.04, 0.2, 0.02], [2.7, 2.17, -0.14], CORES.tinta, { contorno: false, anim: "flutua" }),

    // linhas de velocidade no ar
    ...(
      [
        [-0.25, 0.9, -1.0],
        [0.95, 0.6, 0.5],
        [0.6, 1.35, -0.4],
        [-0.35, 0.45, 1.3],
        [1.1, 1.1, 1.9],
      ] as Vetor[]
    ).map((pos) =>
      caixa([0.03, 0.03, 0.7], pos, CORES.papel, { brilha: true, anim: "passa" }),
    ),
  ],
  personagens: [{ pos: [0.3, 0.1, 0.55], rotY: 0.35, acessorio: "faixa", cor: CORES.vermelho }],
};

const obby: Kit = {
  chao: "#b9c1ce",
  alvo: [0, 1.4, 0],
  descricao:
    "Ilustração 3D do obby: plataformas coloridas em escada, moedas girando, uma torre e a bandeira de chegada.",
  pecas: [
    caixa([1.2, 0.5, 1.2], [-2.6, 0.25, 1.4], CORES.papel),
    caixa([0.8, 0.25, 0.8], [-1.5, 0.7, 0.6], CORES.amarelo),
    caixa([0.8, 0.25, 0.8], [-0.4, 1.15, 1.1], CORES.azul),
    caixa([0.8, 0.25, 0.8], [0.6, 1.6, 0.3], CORES.vermelho),
    caixa([0.8, 0.25, 0.8], [1.5, 2.05, -0.5], CORES.verde),
    caixa([0.6, 2.2, 0.6], [2.6, 1.1, -1.4], "#d5dbe5"),
    caixa([1.2, 0.4, 1.2], [2.6, 2.4, -1.4], CORES.papel),
    ...(
      [
        [-1.5, 1.2, 0.6],
        [-0.4, 1.65, 1.1],
        [0.6, 2.1, 0.3],
        [1.5, 2.55, -0.5],
      ] as Vetor[]
    ).map((pos) =>
      cilindro([0.16, 0.16, 0.05, 16], pos, CORES.amarelo, { rot: [0, 0, Math.PI / 2], anim: "gira" }),
    ),
    cilindro([0.04, 0.04, 1.1, 8], [2.95, 3.15, -1.75], CORES.tinta),
    caixa([0.5, 0.3, 0.05], [3.22, 3.5, -1.75], CORES.verde),
  ],
  personagens: [{ pos: [-2.6, 0.5, 1.4], rotY: 0.6 }],
};

export const KITS: Record<Projeto["id"], Kit> = {
  obby,
  corrida,
  faroeste,
  arena,
  dinossauros,
};
