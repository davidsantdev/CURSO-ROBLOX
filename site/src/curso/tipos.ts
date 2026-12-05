/**
 * Tipos da grade do curso. Só tipos, sem código: o Next, a plataforma e os scripts
 * (que rodam direto no Node) importam daqui com `import type`.
 */

export type CorTijolo = "amarelo" | "azul" | "vermelho" | "verde" | "ceu";

/** Pergunta do quiz. `correta` é a posição da opção certa em `opcoes`, contando do 0. */
export type Pergunta = { enunciado: string; opcoes: string[]; correta: number; explicacao: string };

/** A tarefa prática da aula (o "desafio"). Com `pedeLink`, a tela pede o link do jogo publicado. */
export type Tarefa = { titulo: string; texto: string; pedeLink?: boolean };

export type Aula = {
  /**
   * Slug único no curso todo, ex.: "instalar-e-configurar-o-studio".
   * É a chave do progresso dos alunos no banco: depois de publicar, nunca mude.
   */
  id: string;
  /** EXATAMENTE o mesmo título que aparece no site. */
  titulo: string;
  /** Duração estimada do vídeo. */
  minutos: number;
  /** Link de incorporação (YouTube, Panda, Bunny, Vimeo). null = "vídeo em breve". */
  video: string | null;
  /** A promessa da aula, 1 a 2 frases. */
  resumo: string;
  /** "Nesta aula você vai": 3 a 4 itens. */
  objetivos: string[];
  /** Pedido pronto para copiar e colar na IA (só aulas práticas). */
  pedidoIA?: string;
  /** Tarefa prática da aula (o "desafio"). */
  tarefa: Tarefa;
};

export type Modulo = {
  /** "m01" … "m12" */
  id: string;
  /** 1 … 12 */
  numero: number;
  /** EXATAMENTE o título do site. */
  titulo: string;
  /** 1 a 2 frases. */
  descricao: string;
  cor: CorTijolo;
  projeto?: "obby" | "corrida" | "faroeste" | "arena" | "dinossauros";
  /** 4 aulas. */
  aulas: Aula[];
  /** 4 ou 5 perguntas. */
  quiz: Pergunta[];
};

/** Uma aula com o lugar dela no curso: `posicao` vai de 1 a 48 e `posicaoNoModulo` de 1 a 4. */
export type AulaNaTrilha = Aula & { modulo: Modulo; posicao: number; posicaoNoModulo: number };
