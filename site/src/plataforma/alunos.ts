// Alunos do ponto de vista do admin: a lista e os números gerais.
// Só o admin vê isto. Nada aqui aparece para outro aluno (LGPD: sem ranking, sem comparação).
// Em Server Component, chame depois de exigirAdmin() (ele já avisa o Next com io()).
import { totalAulas, trilha } from "../curso/index.ts";
import { banco } from "./banco.ts";
import { exigirData, exigirId, percentual, SQL_PEDIDO_ABERTO } from "./regras.ts";
import { calcularSequencia, diaLocal, somarDias } from "./tempo.ts";

export type LinhaAluno = {
  id: number;
  nome: string;
  email: string;
  papel: "aluno" | "admin";
  status: "convite-pendente" | "ativo" | "revogado";
  criadoEm: string;
  ultimoAcessoEm: string | null;
  /** Inteiro de 0 a 100. */
  percentual: number;
  /** Sequência atual de dias de estudo. */
  sequencia: number;
  /** Pedidos de ajuda esperando a primeira resposta. */
  pedidosAbertos: number;
};

type LinhaDoBanco = {
  id: number;
  nome: string;
  email: string;
  papel: string;
  tem_senha: number;
  criado_em: string;
  ultimo_acesso_em: string | null;
  acesso_revogado_em: string | null;
};

/**
 * Confere que o aluno existe e devolve o id. Os outros módulos de dados usam antes de gravar,
 * para o erro ser "Aluno não encontrado." e não uma falha de chave estrangeira do SQLite.
 */
export function exigirAlunoExistente(alunoId: number): number {
  const id = exigirId(alunoId, "Aluno inválido.");
  if (!banco().prepare("SELECT 1 FROM alunos WHERE id = ?").get(id)) {
    throw new Error("Aluno não encontrado.");
  }
  return id;
}

// Monta as linhas com poucas consultas (uma por tabela), em vez de uma por aluno.
function montarLinhas(hoje: string): { linha: LinhaAluno; estudouNaSemana: boolean }[] {
  const db = banco();
  const inicioSemana = somarDias(hoje, -6);
  const aulasDoCurso = new Set(trilha.map((aula) => aula.id));

  const concluidas = new Map<number, number>();
  const conclusoes = db
    .prepare("SELECT aluno_id, aula_id FROM aulas_progresso WHERE concluida_em IS NOT NULL")
    .all() as { aluno_id: number; aula_id: string }[];
  for (const { aluno_id, aula_id } of conclusoes) {
    // Aula que saiu do curso não conta.
    if (aulasDoCurso.has(aula_id)) concluidas.set(aluno_id, (concluidas.get(aluno_id) ?? 0) + 1);
  }

  const dias = new Map<number, string[]>();
  const atividade = db
    .prepare("SELECT aluno_id, dia FROM atividade_diaria")
    .all() as { aluno_id: number; dia: string }[];
  for (const { aluno_id, dia } of atividade) {
    const lista = dias.get(aluno_id);
    if (lista) lista.push(dia);
    else dias.set(aluno_id, [dia]);
  }

  const abertos = new Map<number, number>();
  const contagem = db
    .prepare(`SELECT aluno_id, COUNT(*) AS n FROM pedidos_ajuda WHERE ${SQL_PEDIDO_ABERTO} GROUP BY aluno_id`)
    .all() as { aluno_id: number; n: number }[];
  for (const { aluno_id, n } of contagem) abertos.set(aluno_id, Number(n));

  const alunos = db
    .prepare(
      `SELECT id, nome, email, papel, senha_hash IS NOT NULL AS tem_senha,
              criado_em, ultimo_acesso_em, acesso_revogado_em
       FROM alunos ORDER BY criado_em DESC, id DESC`,
    )
    .all() as LinhaDoBanco[];

  return alunos.map((aluno) => {
    const diasDoAluno = dias.get(aluno.id) ?? [];
    return {
      linha: {
        id: aluno.id,
        nome: aluno.nome,
        email: aluno.email,
        papel: aluno.papel === "admin" ? "admin" : "aluno",
        status: aluno.acesso_revogado_em ? "revogado" : aluno.tem_senha ? "ativo" : "convite-pendente",
        criadoEm: aluno.criado_em,
        ultimoAcessoEm: aluno.ultimo_acesso_em,
        percentual: percentual(concluidas.get(aluno.id) ?? 0, totalAulas),
        sequencia: calcularSequencia(diasDoAluno, hoje).atual,
        pedidosAbertos: abertos.get(aluno.id) ?? 0,
      },
      estudouNaSemana: diasDoAluno.some((dia) => dia >= inicioSemana && dia <= hoje),
    };
  });
}

/** Todos os alunos (admins também, com `papel`), dos mais novos para os mais antigos. */
export function listarAlunos(agora = new Date()): LinhaAluno[] {
  return montarLinhas(diaLocal(exigirData(agora))).map(({ linha }) => linha);
}

/**
 * Números do topo do admin. Contam só quem tem papel "aluno" e acesso ativo (com senha e sem
 * revogação). `mediaProgresso` é o percentual médio da trilha (inteiro de 0 a 100) desses alunos.
 * `pedidosAbertos` conta todos os pedidos que esperam a primeira resposta.
 */
export function resumoAdmin(agora = new Date()): {
  alunosAtivos: number;
  ativosUltimos7Dias: number;
  pedidosAbertos: number;
  mediaProgresso: number;
} {
  const hoje = diaLocal(exigirData(agora));
  const ativos = montarLinhas(hoje).filter(
    ({ linha }) => linha.papel === "aluno" && linha.status === "ativo",
  );
  const { n } = banco()
    .prepare(`SELECT COUNT(*) AS n FROM pedidos_ajuda WHERE ${SQL_PEDIDO_ABERTO}`)
    .get() as { n: number };
  const soma = ativos.reduce((total, { linha }) => total + linha.percentual, 0);
  return {
    alunosAtivos: ativos.length,
    ativosUltimos7Dias: ativos.filter(({ estudouNaSemana }) => estudouNaSemana).length,
    pedidosAbertos: Number(n),
    mediaProgresso: ativos.length ? Math.round(soma / ativos.length) : 0,
  };
}
