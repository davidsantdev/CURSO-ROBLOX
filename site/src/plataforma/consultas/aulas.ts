import "server-only";

import { banco } from "@/plataforma/banco";

/** A tarefa da aula, se o aluno já marcou como feita. Objeto simples (o node:sqlite devolve protótipo nulo). */
export function tarefaDaAula(
  alunoId: number,
  aulaId: string,
): { feitaEm: string; link: string | null; comentario: string | null } | null {
  const linha = banco()
    .prepare("SELECT feita_em, link, comentario FROM tarefas_feitas WHERE aluno_id = ? AND aula_id = ?")
    .get(alunoId, aulaId) as { feita_em: string; link: string | null; comentario: string | null } | undefined;
  return linha ? { feitaEm: linha.feita_em, link: linha.link, comentario: linha.comentario } : null;
}

/** Todas as tarefas feitas pelo aluno, por id da aula. */
export function tarefasDoAluno(alunoId: number): Map<string, { feitaEm: string; link: string | null; comentario: string | null }> {
  const linhas = banco()
    .prepare("SELECT aula_id, feita_em, link, comentario FROM tarefas_feitas WHERE aluno_id = ?")
    .all(alunoId) as { aula_id: string; feita_em: string; link: string | null; comentario: string | null }[];
  return new Map(linhas.map((l) => [l.aula_id, { feitaEm: l.feita_em, link: l.link, comentario: l.comentario }]));
}

/** A melhor tentativa do quiz do módulo e quantas vezes o aluno já tentou. */
export function tentativasDoQuiz(
  alunoId: number,
  moduloId: string,
): { melhor: { acertos: number; total: number } | null; quantidade: number } {
  const linha = banco()
    .prepare(
      `SELECT COUNT(*) AS quantidade, MAX(acertos) AS acertos, MAX(total) AS total
       FROM quiz_tentativas WHERE aluno_id = ? AND modulo_id = ?`,
    )
    .get(alunoId, moduloId) as { quantidade: number; acertos: number | null; total: number | null };
  return {
    quantidade: Number(linha.quantidade),
    melhor: linha.acertos === null || linha.total === null ? null : { acertos: linha.acertos, total: linha.total },
  };
}
