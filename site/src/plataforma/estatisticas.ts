// Os números do aluno: progresso, onde continuar, sequência, tempo, tarefas, quiz, XP, meta e ritmo.
// Só lê o banco. Nunca chama verificarConquistas: é ela que usa a `base` calculada aqui.
// Em Server Component, chame depois de exigirAluno() (ele já avisa o Next com io()).
import { curso, totalAulas, totalTarefas, trilha } from "../curso/index.ts";
import type { AulaNaTrilha, Modulo } from "../curso/tipos.ts";
import { banco } from "./banco.ts";
import { CONQUISTAS, exigirData, exigirId, nivelPorXp, percentual, XP } from "./regras.ts";
import type { BaseConquistas } from "./regras.ts";
import { calcularSequencia, diaLocal, inicioDaSemana, rotuloDia, somarDias } from "./tempo.ts";

export type EstadoModulo = "concluido" | "em-andamento" | "nao-iniciado";

export type ResumoModulo = {
  modulo: Modulo;
  concluidas: number;
  total: number;
  /** Inteiro de 0 a 100. */
  percentual: number;
  tarefasFeitas: number;
  melhorQuiz: { acertos: number; total: number } | null;
  /** "concluido" quando todas as aulas foram concluídas (o quiz não é obrigatório). */
  estado: EstadoModulo;
};

export type DiaResumo = { dia: string; rotulo: string; minutos: number; aulasConcluidas: number; hoje: boolean };

export type Estatisticas = {
  /** Dia de hoje (AAAA-MM-DD) no fuso do curso. */
  hoje: string;
  /** `percentual` é inteiro de 0 a 100, arredondado para baixo. */
  aulas: { concluidas: number; total: number; percentual: number; aulasRestantes: number; minutosRestantes: number };
  /** Só as aulas com visita ou tarefa feita. Datas em ISO UTC. */
  progressoPorAula: Record<
    string,
    { concluida: boolean; concluidaEm: string | null; ultimaVisitaEm: string; tarefaFeita: boolean }
  >;
  modulos: ResumoModulo[];
  /** null = trilha completa. */
  continuar: { aula: AulaNaTrilha; motivo: "em-andamento" | "proxima" | "inicio" } | null;
  sequencia: { atual: number; maior: number; ativoHoje: boolean };
  /** Dias com estudo, do mais antigo para o mais novo. */
  diasAtivos: string[];
  /** Os últimos 7 dias, terminando hoje. */
  semana: DiaResumo[];
  /** `semana` é a soma das barras de `semana` (os últimos 7 dias). */
  minutosEstudados: { total: number; semana: number; maiorDia: number };
  /** pendentes: aulas concluídas sem a tarefa feita, as concluídas há mais tempo primeiro. */
  tarefas: { feitas: number; total: number; pendentes: AulaNaTrilha[] };
  /** `total` é o número de quizzes do curso (um por módulo); `media` vai de 0 a 1, das melhores tentativas. */
  quiz: { feitos: number; total: number; media: number | null };
  xp: number;
  nivel: ReturnType<typeof nivelPorXp>;
  /** Aulas concluídas desde o domingo. */
  meta: { semanal: number; feitasNaSemana: number };
  /** Em ordem de quando foram ganhas. */
  conquistas: { id: string; ganhaEm: string }[];
  /** Média das últimas 4 semanas (uma casa decimal); null se não der para prever. */
  ritmo: { aulasPorSemana: number; semanasParaTerminar: number | null };
  base: BaseConquistas;
};

type LinhaProgresso = { aula_id: string; ultima_visita_em: string; concluida_em: string | null };
type LinhaTarefa = { aula_id: string; feita_em: string };
type Tentativa = { modulo_id: string; acertos: number; total: number };
type LinhaDia = { dia: string; segundos: number };
type LinhaConquista = { conquista_id: string; ganha_em: string };
type Conclusao = { aula: AulaNaTrilha; em: number; dia: string | null };

const DIA_MS = 24 * 60 * 60 * 1000;
const FORMATO_DIA = /^\d{4}-\d{2}-\d{2}$/;
const SEMANAS_DO_RITMO = 4;

/** Momento em milissegundos. Data estragada vira -Infinity (conta como "muito antiga"). */
function momento(iso: string | null): number {
  const valor = iso ? Date.parse(iso) : Number.NaN;
  return Number.isNaN(valor) ? -Infinity : valor;
}

function minutos(segundos: number): number {
  return Math.floor(Math.max(segundos, 0) / 60);
}

/** Quantos dias de `inicio` até `fim` (dias AAAA-MM-DD, sem fuso). */
function diasEntre(inicio: string, fim: string): number {
  return Math.round((Date.parse(fim) - Date.parse(inicio)) / DIA_MS);
}

/** A melhor tentativa é a de maior proporção de acertos; no empate, a de mais acertos. */
function melhorTentativa(tentativas: Tentativa[]): { acertos: number; total: number } | null {
  let melhor: Tentativa | null = null;
  for (const tentativa of tentativas) {
    if (!(tentativa.total > 0)) continue;
    if (!melhor) {
      melhor = tentativa;
      continue;
    }
    // Compara as proporções por multiplicação cruzada, sem erro de arredondamento.
    const diferenca = tentativa.acertos * melhor.total - melhor.acertos * tentativa.total;
    if (diferenca > 0 || (diferenca === 0 && tentativa.acertos > melhor.acertos)) melhor = tentativa;
  }
  return melhor ? { acertos: melhor.acertos, total: melhor.total } : null;
}

/**
 * Onde continuar:
 * 1. a aula visitada mais recentemente que ainda não foi concluída ("em-andamento"),
 *    desde que a visita seja depois da última conclusão. Uma aula espiada lá atrás, antes
 *    de o aluno seguir concluindo outras, ficou para trás e não puxa o aluno de volta;
 * 2. senão, a primeira aula não concluída na ordem da trilha ("proxima", ou "inicio" se
 *    nenhuma foi concluída);
 * 3. null se tudo foi concluído.
 */
function escolherContinuar(
  progresso: Map<string, LinhaProgresso>,
  concluidas: number,
): Estatisticas["continuar"] {
  let ultimaConclusao = -Infinity;
  for (const aula of trilha) {
    const concluidaEm = progresso.get(aula.id)?.concluida_em ?? null;
    if (concluidaEm) ultimaConclusao = Math.max(ultimaConclusao, momento(concluidaEm));
  }

  let emAndamento: { aula: AulaNaTrilha; visita: number } | null = null;
  for (const aula of trilha) {
    const linha = progresso.get(aula.id);
    if (!linha || linha.concluida_em) continue;
    const visita = momento(linha.ultima_visita_em);
    if (visita < ultimaConclusao) continue;
    // No empate, fica a que vem antes na trilha.
    if (!emAndamento || visita > emAndamento.visita) emAndamento = { aula, visita };
  }
  if (emAndamento) return { aula: emAndamento.aula, motivo: "em-andamento" };

  const proxima = trilha.find((aula) => !progresso.get(aula.id)?.concluida_em);
  if (!proxima) return null;
  return { aula: proxima, motivo: concluidas > 0 ? "proxima" : "inicio" };
}

/**
 * Aulas por semana nas últimas 4 semanas e quantas semanas faltam nesse ritmo.
 * Quem começou há menos de 4 semanas é medido só pelo tempo que já estuda (no mínimo
 * 1 semana): dividir por 4 faria todo aluno novo parecer lento.
 */
function calcularRitmo(
  conclusoes: Conclusao[],
  diasAtivos: string[],
  hoje: string,
  restantes: number,
): Estatisticas["ritmo"] {
  const inicioJanela = somarDias(hoje, -(SEMANAS_DO_RITMO * 7 - 1));
  const naJanela = conclusoes.filter((c) => c.dia !== null && c.dia >= inicioJanela && c.dia <= hoje).length;
  let primeiroDia = hoje;
  for (const dia of [...diasAtivos, ...conclusoes.map((c) => c.dia)]) {
    if (dia && dia < primeiroDia) primeiroDia = dia;
  }
  const semanas = Math.min(SEMANAS_DO_RITMO, Math.max(1, (diasEntre(primeiroDia, hoje) + 1) / 7));
  const porSemana = naJanela / semanas;
  let semanasParaTerminar: number | null = null;
  if (restantes === 0) semanasParaTerminar = 0;
  // O desconto mínimo evita que um erro de arredondamento (4,0000001) vire uma semana a mais.
  else if (porSemana > 0) semanasParaTerminar = Math.ceil(restantes / porSemana - 1e-9);
  return { aulasPorSemana: Math.round(porSemana * 10) / 10, semanasParaTerminar };
}

/**
 * Tudo o que as telas do aluno mostram, calculado de uma vez. `agora` define o "hoje"
 * (no fuso de São Paulo) da sequência, da semana, da meta e do ritmo.
 * Aulas e módulos que saíram do curso não entram em nenhuma conta.
 */
export function estatisticasDoAluno(alunoId: number, agora = new Date()): Estatisticas {
  const id = exigirId(alunoId, "Aluno inválido.");
  const hoje = diaLocal(exigirData(agora));
  const db = banco();

  const aluno = db.prepare("SELECT meta_semanal FROM alunos WHERE id = ?").get(id) as
    | { meta_semanal: number }
    | undefined;
  if (!aluno) throw new Error("Aluno não encontrado.");

  const progresso = new Map(
    (
      db
        .prepare("SELECT aula_id, ultima_visita_em, concluida_em FROM aulas_progresso WHERE aluno_id = ?")
        .all(id) as LinhaProgresso[]
    ).map((linha) => [linha.aula_id, linha]),
  );
  const tarefas = new Map(
    (
      db.prepare("SELECT aula_id, feita_em FROM tarefas_feitas WHERE aluno_id = ?").all(id) as LinhaTarefa[]
    ).map((linha) => [linha.aula_id, linha]),
  );
  const tentativas = db
    .prepare("SELECT modulo_id, acertos, total FROM quiz_tentativas WHERE aluno_id = ?")
    .all(id) as Tentativa[];
  const dias = (
    db.prepare("SELECT dia, segundos FROM atividade_diaria WHERE aluno_id = ? ORDER BY dia").all(id) as LinhaDia[]
  ).filter((linha) => FORMATO_DIA.test(linha.dia));
  const { n: pedidosAjuda } = db
    .prepare("SELECT COUNT(*) AS n FROM pedidos_ajuda WHERE aluno_id = ?")
    .get(id) as { n: number };
  const ganhas = db
    .prepare(
      "SELECT conquista_id, ganha_em FROM conquistas_ganhas WHERE aluno_id = ? ORDER BY ganha_em, conquista_id",
    )
    .all(id) as LinhaConquista[];

  // ---------- aulas ----------
  const conclusoes: Conclusao[] = [];
  const progressoPorAula: Estatisticas["progressoPorAula"] = {};
  let minutosRestantes = 0;
  for (const aula of trilha) {
    const linha = progresso.get(aula.id);
    const tarefa = tarefas.get(aula.id);
    if (linha?.concluida_em) {
      const em = momento(linha.concluida_em);
      conclusoes.push({ aula, em, dia: Number.isFinite(em) ? diaLocal(new Date(em)) : null });
    } else {
      minutosRestantes += aula.minutos;
    }
    if (linha || tarefa) {
      progressoPorAula[aula.id] = {
        concluida: Boolean(linha?.concluida_em),
        concluidaEm: linha?.concluida_em || null,
        // Tarefa feita sem visita registrada: a data da tarefa vale como visita.
        ultimaVisitaEm: linha?.ultima_visita_em ?? tarefa?.feita_em ?? "",
        tarefaFeita: Boolean(tarefa),
      };
    }
  }
  const concluidas = conclusoes.length;
  const aulasRestantes = totalAulas - concluidas;

  // ---------- módulos ----------
  const tentativasPorModulo = new Map<string, Tentativa[]>();
  for (const tentativa of tentativas) {
    const lista = tentativasPorModulo.get(tentativa.modulo_id);
    if (lista) lista.push(tentativa);
    else tentativasPorModulo.set(tentativa.modulo_id, [tentativa]);
  }
  const modulos: ResumoModulo[] = curso.map((modulo) => {
    const total = modulo.aulas.length;
    const concluidasNoModulo = modulo.aulas.filter((aula) => progresso.get(aula.id)?.concluida_em).length;
    const tarefasFeitas = modulo.aulas.filter((aula) => tarefas.has(aula.id)).length;
    const tentativasDoModulo = tentativasPorModulo.get(modulo.id) ?? [];
    const comecou =
      tarefasFeitas > 0 ||
      tentativasDoModulo.length > 0 ||
      modulo.aulas.some((aula) => progresso.has(aula.id));
    return {
      modulo,
      concluidas: concluidasNoModulo,
      total,
      percentual: percentual(concluidasNoModulo, total),
      tarefasFeitas,
      melhorQuiz: melhorTentativa(tentativasDoModulo),
      estado: concluidasNoModulo === total ? "concluido" : comecou ? "em-andamento" : "nao-iniciado",
    };
  });

  // ---------- dias, sequência e tempo ----------
  const diasAtivos = dias.map((linha) => linha.dia);
  const sequencia = calcularSequencia(diasAtivos, hoje);
  const segundosPorDia = new Map(dias.map((linha) => [linha.dia, linha.segundos]));
  const conclusoesPorDia = new Map<string, number>();
  for (const { dia } of conclusoes) {
    if (dia) conclusoesPorDia.set(dia, (conclusoesPorDia.get(dia) ?? 0) + 1);
  }
  const semana: DiaResumo[] = [];
  for (let atras = 6; atras >= 0; atras--) {
    const dia = somarDias(hoje, -atras);
    semana.push({
      dia,
      rotulo: rotuloDia(dia),
      minutos: minutos(segundosPorDia.get(dia) ?? 0),
      aulasConcluidas: conclusoesPorDia.get(dia) ?? 0,
      hoje: atras === 0,
    });
  }
  const minutosEstudados = {
    total: minutos(dias.reduce((soma, linha) => soma + Math.max(linha.segundos, 0), 0)),
    // Soma das barras, para o número da semana bater com o gráfico.
    semana: semana.reduce((soma, dia) => soma + dia.minutos, 0),
    maiorDia: dias.reduce((maior, linha) => Math.max(maior, minutos(linha.segundos)), 0),
  };

  // ---------- tarefas e quiz ----------
  const tarefasFeitas = trilha.filter((aula) => tarefas.has(aula.id)).length;
  const pendentes = conclusoes
    .filter(({ aula }) => !tarefas.has(aula.id))
    .sort((a, b) => a.em - b.em || a.aula.posicao - b.aula.posicao)
    .map(({ aula }) => aula);
  const melhores = modulos.flatMap((m) => (m.melhorQuiz ? [m.melhorQuiz] : []));
  const quiz = {
    feitos: melhores.length,
    total: curso.length,
    media: melhores.length
      ? melhores.reduce((soma, q) => soma + q.acertos / q.total, 0) / melhores.length
      : null,
  };

  // ---------- XP, meta e ritmo ----------
  const acertosQuiz = melhores.reduce((soma, q) => soma + q.acertos, 0);
  const xp =
    concluidas * XP.aula +
    tarefasFeitas * XP.tarefa +
    acertosQuiz * XP.acertoQuiz +
    diasAtivos.length * XP.diaAtivo;
  const domingo = inicioDaSemana(hoje);
  const meta = {
    semanal: aluno.meta_semanal,
    feitasNaSemana: conclusoes.filter((c) => c.dia !== null && c.dia >= domingo && c.dia <= hoje).length,
  };

  // ---------- conquistas ----------
  const conhecidas = new Set(CONQUISTAS.map((conquista) => conquista.id));
  const conquistas = ganhas
    .filter((linha) => conhecidas.has(linha.conquista_id))
    .map((linha) => ({ id: linha.conquista_id, ganhaEm: linha.ganha_em }));

  const percentualTrilha = percentual(concluidas, totalAulas);
  const base: BaseConquistas = {
    aulasConcluidas: concluidas,
    tarefasFeitas,
    modulosConcluidos: modulos.filter((m) => m.estado === "concluido").length,
    projetosConcluidos: modulos.filter((m) => m.estado === "concluido" && m.modulo.projeto).length,
    quizzesFeitos: quiz.feitos,
    quizzesNotaMaxima: melhores.filter((q) => q.acertos >= q.total).length,
    sequenciaMaior: sequencia.maior,
    pedidosAjuda: Number(pedidosAjuda),
    percentualTrilha,
    maiorDiaMinutos: minutosEstudados.maiorDia,
    metaSemanalBatida: meta.feitasNaSemana >= meta.semanal,
  };

  return {
    hoje,
    aulas: { concluidas, total: totalAulas, percentual: percentualTrilha, aulasRestantes, minutosRestantes },
    progressoPorAula,
    modulos,
    continuar: escolherContinuar(progresso, concluidas),
    sequencia,
    diasAtivos,
    semana,
    minutosEstudados,
    tarefas: { feitas: tarefasFeitas, total: totalTarefas, pendentes },
    quiz,
    xp,
    nivel: nivelPorXp(xp),
    meta,
    conquistas,
    ritmo: calcularRitmo(conclusoes, diasAtivos, hoje, aulasRestantes),
    base,
  };
}
