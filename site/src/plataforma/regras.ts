// Regras do jogo do curso: XP, níveis, conquistas, limites dos campos e validações comuns.
// Puro (sem banco): roda no Next, nos scripts e nos testes.
import { aulaPorId, moduloPorId } from "../curso/index.ts";
import type { AulaNaTrilha, CorTijolo, Modulo } from "../curso/tipos.ts";

// ---------- XP e níveis ----------

/** Quanto vale cada coisa feita. */
export const XP = { aula: 50, tarefa: 30, acertoQuiz: 10, diaAtivo: 5 } as const;

export type Nivel = { numero: number; nome: string; xpMinimo: number };

export const NIVEIS: Nivel[] = [
  { numero: 1, nome: "Novato do Studio", xpMinimo: 0 },
  { numero: 2, nome: "Construtor de Blocos", xpMinimo: 250 },
  { numero: 3, nome: "Programador Aprendiz", xpMinimo: 700 },
  { numero: 4, nome: "Criador de Mundos", xpMinimo: 1400 },
  { numero: 5, nome: "Mestre do Obby", xpMinimo: 2300 },
  { numero: 6, nome: "Lenda do Studio", xpMinimo: 3500 },
];

/** O nível desse XP e o progresso (de 0 a 1) até o próximo. No último nível, o progresso é 1. */
export function nivelPorXp(xp: number): { atual: Nivel; proximo: Nivel | null; progresso: number } {
  const pontos = Number.isFinite(xp) ? Math.max(0, xp) : 0;
  const indice = Math.max(0, NIVEIS.findLastIndex((nivel) => pontos >= nivel.xpMinimo));
  const atual = NIVEIS[indice];
  const proximo = NIVEIS[indice + 1] ?? null;
  const progresso = proximo ? (pontos - atual.xpMinimo) / (proximo.xpMinimo - atual.xpMinimo) : 1;
  return { atual, proximo, progresso: Math.min(1, Math.max(0, progresso)) };
}

// ---------- Conquistas ----------

/** Os números do aluno que decidem as conquistas. `percentualTrilha` vai de 0 a 100. */
export type BaseConquistas = {
  aulasConcluidas: number;
  tarefasFeitas: number;
  modulosConcluidos: number;
  projetosConcluidos: number;
  quizzesFeitos: number;
  quizzesNotaMaxima: number;
  sequenciaMaior: number;
  pedidosAjuda: number;
  percentualTrilha: number;
  maiorDiaMinutos: number;
  metaSemanalBatida: boolean;
};

export type IconeConquista =
  | "bandeira"
  | "martelo"
  | "fogo"
  | "estrela"
  | "trofeu"
  | "foguete"
  | "cerebro"
  | "mao"
  | "relogio"
  | "medalha"
  | "coroa"
  | "alvo";

export type Conquista = {
  id: string;
  titulo: string;
  /** Comemora o que o aluno fez. Vai no aviso do sino e no cartão da conquista ganha. */
  descricao: string;
  /** Como ganhar, para mostrar na conquista que ainda está bloqueada. */
  comoGanhar: string;
  icone: IconeConquista;
  cor: CorTijolo;
  criterio: (b: BaseConquistas) => boolean;
  /** Quanto falta, para uma barra de progresso na conquista bloqueada. */
  progresso: (b: BaseConquistas) => { atual: number; alvo: number };
};

type CampoNumerico = {
  [C in keyof BaseConquistas]: BaseConquistas[C] extends number ? C : never;
}[keyof BaseConquistas];

// A maioria das conquistas é "chegar a um número": o critério e o progresso saem do mesmo alvo.
function aoChegarEm(campo: CampoNumerico, alvo: number): Pick<Conquista, "criterio" | "progresso"> {
  return {
    criterio: (b) => b[campo] >= alvo,
    progresso: (b) => ({ atual: Math.min(Math.max(b[campo], 0), alvo), alvo }),
  };
}

export const CONQUISTAS: Conquista[] = [
  {
    id: "primeiro-passo",
    titulo: "Primeiro passo",
    descricao: "Você concluiu a sua primeira aula. A aventura começou!",
    comoGanhar: "Conclua a sua primeira aula.",
    icone: "bandeira",
    cor: "amarelo",
    ...aoChegarEm("aulasConcluidas", 1),
  },
  {
    id: "mao-na-massa",
    titulo: "Mão na massa",
    descricao: "Você fez a sua primeira tarefa prática. Isso é criar de verdade!",
    comoGanhar: "Faça a tarefa prática de uma aula.",
    icone: "martelo",
    cor: "vermelho",
    ...aoChegarEm("tarefasFeitas", 1),
  },
  {
    id: "sequencia-3",
    titulo: "Esquentando",
    descricao: "Três dias seguidos de estudo. Que ritmo bom!",
    comoGanhar: "Estude 3 dias seguidos.",
    icone: "fogo",
    cor: "amarelo",
    ...aoChegarEm("sequenciaMaior", 3),
  },
  {
    id: "sequencia-7",
    titulo: "Semana em chamas",
    descricao: "Sete dias seguidos! Você está pegando fogo.",
    comoGanhar: "Estude 7 dias seguidos.",
    icone: "fogo",
    cor: "vermelho",
    ...aoChegarEm("sequenciaMaior", 7),
  },
  {
    id: "sequencia-30",
    titulo: "Imparável",
    descricao: "Trinta dias seguidos de estudo. Isso é coisa de lenda!",
    comoGanhar: "Estude 30 dias seguidos.",
    icone: "coroa",
    cor: "ceu",
    ...aoChegarEm("sequenciaMaior", 30),
  },
  {
    id: "primeiro-modulo",
    titulo: "Módulo completo",
    descricao: "Você terminou um módulo inteiro. Bora para o próximo!",
    comoGanhar: "Conclua todas as aulas de um módulo.",
    icone: "medalha",
    cor: "verde",
    ...aoChegarEm("modulosConcluidos", 1),
  },
  {
    id: "nota-maxima",
    titulo: "Nota máxima",
    descricao: "Você acertou todas as perguntas de um quiz. Mandou muito bem!",
    comoGanhar: "Acerte todas as perguntas de um quiz.",
    icone: "estrela",
    cor: "amarelo",
    ...aoChegarEm("quizzesNotaMaxima", 1),
  },
  {
    id: "cinco-quizzes",
    titulo: "Cérebro turbinado",
    descricao: "Você já fez 5 quizzes. Sua cabeça está a mil!",
    comoGanhar: "Faça o quiz de 5 módulos.",
    icone: "cerebro",
    cor: "azul",
    ...aoChegarEm("quizzesFeitos", 5),
  },
  {
    id: "dez-tarefas",
    titulo: "Construtor incansável",
    descricao: "Dez tarefas práticas feitas. Quanta coisa você já criou!",
    comoGanhar: "Faça 10 tarefas práticas.",
    icone: "martelo",
    cor: "ceu",
    ...aoChegarEm("tarefasFeitas", 10),
  },
  {
    id: "metade-da-trilha",
    titulo: "Metade do caminho",
    descricao: "Você já fez metade da trilha. Daqui para a frente é só subir!",
    comoGanhar: "Conclua metade das aulas da trilha.",
    icone: "bandeira",
    cor: "azul",
    ...aoChegarEm("percentualTrilha", 50),
  },
  {
    id: "primeiro-jogo",
    titulo: "Primeiro jogo",
    descricao: "Você terminou o seu primeiro projeto de jogo. Que orgulho!",
    comoGanhar: "Conclua todas as aulas de um projeto de jogo.",
    icone: "foguete",
    cor: "vermelho",
    ...aoChegarEm("projetosConcluidos", 1),
  },
  {
    id: "cinco-jogos",
    titulo: "Fábrica de jogos",
    descricao: "Os 5 projetos de jogo estão prontos. Você é criador de verdade!",
    comoGanhar: "Conclua os 5 projetos de jogo do curso.",
    icone: "trofeu",
    cor: "verde",
    ...aoChegarEm("projetosConcluidos", 5),
  },
  {
    id: "trilha-completa",
    titulo: "Trilha completa",
    descricao: "Você concluiu todas as aulas do curso. Parabéns, criador!",
    comoGanhar: "Conclua todas as aulas da trilha.",
    icone: "coroa",
    cor: "amarelo",
    ...aoChegarEm("percentualTrilha", 100),
  },
  {
    id: "pediu-ajuda",
    titulo: "Coragem de perguntar",
    descricao: "Você pediu ajuda pela primeira vez. Pedir ajuda também é coragem!",
    comoGanhar: "Mande o seu primeiro pedido de ajuda.",
    icone: "mao",
    cor: "azul",
    ...aoChegarEm("pedidosAjuda", 1),
  },
  {
    id: "foco-total",
    titulo: "Foco total",
    descricao: "Uma hora de estudo em um dia só. Que concentração!",
    comoGanhar: "Estude 60 minutos em um mesmo dia.",
    icone: "relogio",
    cor: "ceu",
    ...aoChegarEm("maiorDiaMinutos", 60),
  },
  {
    id: "meta-batida",
    titulo: "Meta batida",
    descricao: "Você bateu a sua meta da semana. Missão cumprida!",
    comoGanhar: "Conclua as aulas da sua meta da semana.",
    icone: "alvo",
    cor: "verde",
    criterio: (b) => b.metaSemanalBatida,
    progresso: (b) => ({ atual: b.metaSemanalBatida ? 1 : 0, alvo: 1 }),
  },
];

export function conquistaPorId(id: string): Conquista | undefined {
  return CONQUISTAS.find((conquista) => conquista.id === id);
}

// ---------- Pedidos de ajuda ----------

export type StatusPedido = "aguardando" | "respondido" | "resolvido";

/** Resolvido vale mais que tudo; com resposta é "respondido"; sem nada, "aguardando". */
export function statusDoPedido(pedido: { resposta: string | null; resolvidoEm: string | null }): StatusPedido {
  if (pedido.resolvidoEm) return "resolvido";
  return pedido.resposta !== null ? "respondido" : "aguardando";
}

/**
 * Condição SQL de pedido aberto: o que ainda espera a primeira resposta da equipe
 * (o mesmo que statusDoPedido(...) === "aguardando"). A fila do admin e os contadores usam esta.
 */
export const SQL_PEDIDO_ABERTO = "resposta IS NULL AND resolvido_em IS NULL";

// ---------- Limites e validação ----------

/** Limites dos campos (as telas podem usar no maxLength). Tamanhos contam caracteres, não bytes. */
export const LIMITES = {
  segundosPorChamada: 90,
  segundosPorDia: 6 * 60 * 60,
  linkTarefa: 300,
  comentarioTarefa: 1000,
  anotacao: 5000,
  assuntoAjuda: { minimo: 3, maximo: 120 },
  mensagemAjuda: { minimo: 10, maximo: 2000 },
  respostaAjuda: { minimo: 2, maximo: 4000 },
  pedidosAjudaPor24h: 10,
} as const;

/** Percentual inteiro de 0 a 100, arredondado para baixo: só dá 100 quando termina mesmo. */
export function percentual(parte: number, total: number): number {
  if (!(total > 0) || !(parte > 0)) return 0;
  return Math.min(100, Math.floor((parte * 100) / total));
}

/** Confere que o id é um inteiro positivo. Lança Error com `mensagem` se não for. */
export function exigirId(id: unknown, mensagem: string): number {
  if (typeof id !== "number" || !Number.isSafeInteger(id) || id <= 0) throw new Error(mensagem);
  return id;
}

export function exigirData(agora: Date): Date {
  if (!(agora instanceof Date) || Number.isNaN(agora.getTime())) throw new Error("Data inválida.");
  return agora;
}

export function exigirAula(aulaId: string): AulaNaTrilha {
  const aula = typeof aulaId === "string" ? aulaPorId(aulaId) : undefined;
  if (!aula) throw new Error("Não encontramos essa aula no curso.");
  return aula;
}

export function exigirModulo(moduloId: string): Modulo {
  const modulo = typeof moduloId === "string" ? moduloPorId(moduloId) : undefined;
  if (!modulo) throw new Error("Não encontramos esse módulo no curso.");
  return modulo;
}

/** Conta caracteres de verdade (um emoji conta como 1). */
export function contarCaracteres(texto: string): number {
  return [...texto].length;
}

// Caracteres de controle, menos a quebra de linha e o tab.
const CONTROLE = /[^\P{Cc}\n\t]/gu;

/**
 * Deixa o texto pronto para guardar: quebras de linha do Windows viram "\n" (o formulário
 * manda "\r\n", que contaria dobrado no limite), caracteres invisíveis saem e as pontas são aparadas.
 */
export function limparTexto(texto: unknown): string {
  if (typeof texto !== "string") return "";
  return texto.replace(/\r\n?/g, "\n").replace(CONTROLE, "").trim();
}

/** Limpa o texto e confere o tamanho. `nome` abre a frase do erro, ex.: "O assunto". */
export function validarTexto(
  texto: unknown,
  regra: { nome: string; minimo: number; maximo: number },
): string {
  const limpo = limparTexto(texto);
  const tamanho = contarCaracteres(limpo);
  if (tamanho < regra.minimo) {
    throw new Error(
      regra.minimo <= 1
        ? `${regra.nome} não pode ficar em branco.`
        : `${regra.nome} precisa ter pelo menos ${regra.minimo} caracteres.`,
    );
  }
  if (tamanho > regra.maximo) {
    throw new Error(`${regra.nome} pode ter no máximo ${regra.maximo} caracteres.`);
  }
  return limpo;
}
