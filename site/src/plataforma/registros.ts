// O que o aluno faz nas aulas: visita, tempo, conclusão, tarefa, quiz e anotação.
// Toda gravação valida os ids contra o curso, marca o dia como dia de estudo (é o que
// alimenta a sequência) e confere as conquistas no fim, tudo numa transação só.
// Em Server Action, chame depois de exigirAluno(): o alunoId vem da sessão, nunca do formulário.
import { exigirAlunoExistente } from "./alunos.ts";
import { agoraIso, banco, transacao } from "./banco.ts";
import { verificarConquistas } from "./conquistas.ts";
import { contarCaracteres, exigirAula, exigirData, exigirId, exigirModulo, LIMITES, validarTexto } from "./regras.ts";
import { diaLocal } from "./tempo.ts";

/** Corta o tempo em [0, maximo], em segundos inteiros. Valor estranho (NaN, negativo) vira 0. */
function limitarSegundos(segundos: number, maximo: number): number {
  return Number.isFinite(segundos) ? Math.min(Math.max(Math.floor(segundos), 0), maximo) : 0;
}

// Um "sim" ou "false" em texto vindo de formulário viraria true sem esta checagem.
function exigirBooleano(valor: unknown, mensagem: string): void {
  if (typeof valor !== "boolean") throw new Error(mensagem);
}

// Grava o dia como dia de estudo, somando o tempo até o limite do dia, e confere as conquistas.
// Quem chama já validou o aluno e está dentro de uma transação.
function fecharRegistro(alunoId: number, segundos: number, agora: Date): void {
  banco()
    .prepare(
      `INSERT INTO atividade_diaria (aluno_id, dia, segundos) VALUES (?, ?, ?)
       ON CONFLICT (aluno_id, dia) DO UPDATE SET segundos = MIN(segundos + excluded.segundos, ?)`,
    )
    .run(alunoId, diaLocal(agora), segundos, LIMITES.segundosPorDia);
  verificarConquistas(alunoId, agora);
}

// Cria a linha de progresso da aula ou atualiza a última visita. Uma data mais antiga
// (de um script de demonstração, por exemplo) nunca faz a visita voltar no tempo.
function marcarVisita(alunoId: number, aulaId: string, momento: string): void {
  banco()
    .prepare(
      `INSERT INTO aulas_progresso (aluno_id, aula_id, primeira_visita_em, ultima_visita_em)
       VALUES (?, ?, ?, ?)
       ON CONFLICT (aluno_id, aula_id) DO UPDATE SET
         primeira_visita_em = MIN(primeira_visita_em, excluded.primeira_visita_em),
         ultima_visita_em = MAX(ultima_visita_em, excluded.ultima_visita_em)`,
    )
    .run(alunoId, aulaId, momento, momento);
}

/** Link de tarefa: https://, até 300 caracteres. Vazio vira null. */
function validarLink(link: unknown): string | null {
  const limpo = typeof link === "string" ? link.trim() : "";
  if (!limpo) return null;
  if (contarCaracteres(limpo) > LIMITES.linkTarefa) {
    throw new Error(`O link pode ter no máximo ${LIMITES.linkTarefa} caracteres.`);
  }
  let valido = /^https:\/\/\S+$/i.test(limpo);
  if (valido) {
    try {
      valido = new URL(limpo).hostname.length > 0;
    } catch {
      valido = false;
    }
  }
  if (!valido) {
    throw new Error("O link precisa começar com https://. Copie o endereço direto da barra do navegador.");
  }
  return limpo;
}

/**
 * Marca o dia de hoje (no fuso do curso) como dia de estudo, somando `segundos`.
 * Um dia guarda no máximo 6 h; o que passar disso é cortado.
 */
export function registrarAtividade(alunoId: number, segundos = 0, agora = new Date()): void {
  const data = exigirData(agora);
  const tempo = limitarSegundos(segundos, LIMITES.segundosPorDia);
  transacao(() => fecharRegistro(exigirAlunoExistente(alunoId), tempo, data));
}

/** O aluno abriu a aula. É o que alimenta o "continuar de onde parei". */
export function registrarVisita(alunoId: number, aulaId: string, agora = new Date()): void {
  const aula = exigirAula(aulaId);
  const data = exigirData(agora);
  transacao(() => {
    const id = exigirAlunoExistente(alunoId);
    marcarVisita(id, aula.id, agoraIso(data));
    fecharRegistro(id, 0, data);
  });
}

/**
 * Soma o tempo assistindo a aula (a tela manda de tempos em tempos).
 * Aceita no máximo 90 s por chamada e 6 h por dia; o que passar é cortado.
 */
export function adicionarTempo(alunoId: number, aulaId: string, segundos: number, agora = new Date()): void {
  const aula = exigirAula(aulaId);
  const data = exigirData(agora);
  const tempo = limitarSegundos(segundos, LIMITES.segundosPorChamada);
  transacao(() => {
    const id = exigirAlunoExistente(alunoId);
    marcarVisita(id, aula.id, agoraIso(data));
    fecharRegistro(id, tempo, data);
  });
}

/** Marca ou desmarca a aula como concluída. Concluir de novo mantém a data da primeira vez. */
export function definirConclusao(alunoId: number, aulaId: string, concluida: boolean, agora = new Date()): void {
  const aula = exigirAula(aulaId);
  const data = exigirData(agora);
  exigirBooleano(concluida, "Diga se a aula foi concluída ou não.");
  transacao(() => {
    const id = exigirAlunoExistente(alunoId);
    const momento = agoraIso(data);
    if (concluida) {
      marcarVisita(id, aula.id, momento);
      banco()
        .prepare(
          "UPDATE aulas_progresso SET concluida_em = COALESCE(concluida_em, ?) WHERE aluno_id = ? AND aula_id = ?",
        )
        .run(momento, id, aula.id);
    } else {
      banco()
        .prepare("UPDATE aulas_progresso SET concluida_em = NULL WHERE aluno_id = ? AND aula_id = ?")
        .run(id, aula.id);
    }
    fecharRegistro(id, 0, data);
  });
}

/**
 * Marca ou desmarca a tarefa prática da aula.
 * - `extra.link`: https://, até 300 caracteres. `extra.comentario`: até 1000 caracteres.
 * - Só muda o campo que vier em `extra` (texto vazio apaga). Sem `extra`, marcar de novo
 *   mantém o link e o comentário já salvos.
 * - Marcar de novo mantém a data da primeira vez. Desmarcar apaga a tarefa (link e comentário juntos).
 */
export function definirTarefa(
  alunoId: number,
  aulaId: string,
  feita: boolean,
  extra?: { link?: string; comentario?: string },
  agora = new Date(),
): void {
  const aula = exigirAula(aulaId);
  const data = exigirData(agora);
  exigirBooleano(feita, "Diga se a tarefa foi feita ou não.");
  const linkEnviado = extra?.link;
  const comentarioEnviado = extra?.comentario;
  const mudaLink = feita && linkEnviado !== undefined;
  const mudaComentario = feita && comentarioEnviado !== undefined;
  const link = mudaLink ? validarLink(linkEnviado) : null;
  const comentario = mudaComentario
    ? validarTexto(comentarioEnviado, { nome: "O comentário", minimo: 0, maximo: LIMITES.comentarioTarefa }) ||
      null
    : null;

  transacao(() => {
    const id = exigirAlunoExistente(alunoId);
    if (feita) {
      banco()
        .prepare(
          `INSERT INTO tarefas_feitas (aluno_id, aula_id, feita_em, link, comentario) VALUES (?, ?, ?, ?, ?)
           ON CONFLICT (aluno_id, aula_id) DO UPDATE SET
             link = CASE WHEN ? THEN excluded.link ELSE link END,
             comentario = CASE WHEN ? THEN excluded.comentario ELSE comentario END`,
        )
        .run(id, aula.id, agoraIso(data), link, comentario, mudaLink ? 1 : 0, mudaComentario ? 1 : 0);
    } else {
      banco().prepare("DELETE FROM tarefas_feitas WHERE aluno_id = ? AND aula_id = ?").run(id, aula.id);
    }
    fecharRegistro(id, 0, data);
  });
}

/**
 * Corrige e guarda uma tentativa do quiz do módulo. `respostas[i]` é a opção escolhida
 * (contando do 0) na pergunta i, e todas precisam estar respondidas.
 * Devolve os acertos e a opção certa de cada pergunta, para a tela mostrar a correção.
 */
export function salvarTentativaQuiz(
  alunoId: number,
  moduloId: string,
  respostas: number[],
  agora = new Date(),
): { acertos: number; total: number; corretas: number[] } {
  const modulo = exigirModulo(moduloId);
  const data = exigirData(agora);
  const perguntas = modulo.quiz;
  const completas =
    Array.isArray(respostas) &&
    respostas.length === perguntas.length &&
    respostas.every((r, i) => Number.isInteger(r) && r >= 0 && r < perguntas[i].opcoes.length);
  if (!completas) throw new Error("Responda todas as perguntas antes de enviar.");

  const corretas = perguntas.map((pergunta) => pergunta.correta);
  const acertos = respostas.filter((resposta, i) => resposta === corretas[i]).length;
  transacao(() => {
    const id = exigirAlunoExistente(alunoId);
    banco()
      .prepare(
        `INSERT INTO quiz_tentativas (aluno_id, modulo_id, acertos, total, respostas, feita_em)
         VALUES (?, ?, ?, ?, ?, ?)`,
      )
      .run(id, modulo.id, acertos, perguntas.length, JSON.stringify(respostas), agoraIso(data));
    fecharRegistro(id, 0, data);
  });
  return { acertos, total: perguntas.length, corretas };
}

/** Guarda a anotação do aluno na aula (até 5000 caracteres). Texto vazio apaga a anotação. */
export function salvarAnotacao(alunoId: number, aulaId: string, texto: string, agora = new Date()): void {
  const aula = exigirAula(aulaId);
  const data = exigirData(agora);
  const limpo = validarTexto(texto, { nome: "A anotação", minimo: 0, maximo: LIMITES.anotacao });
  transacao(() => {
    const id = exigirAlunoExistente(alunoId);
    if (limpo) {
      banco()
        .prepare(
          `INSERT INTO anotacoes (aluno_id, aula_id, texto, atualizada_em) VALUES (?, ?, ?, ?)
           ON CONFLICT (aluno_id, aula_id) DO UPDATE SET
             texto = excluded.texto, atualizada_em = excluded.atualizada_em`,
        )
        .run(id, aula.id, limpo, agoraIso(data));
    } else {
      banco().prepare("DELETE FROM anotacoes WHERE aluno_id = ? AND aula_id = ?").run(id, aula.id);
    }
    fecharRegistro(id, 0, data);
  });
}

/** A anotação do aluno na aula, ou "" se não houver. Só lê: não conta como dia de estudo. */
export function lerAnotacao(alunoId: number, aulaId: string): string {
  const aula = exigirAula(aulaId);
  const id = exigirId(alunoId, "Aluno inválido.");
  const linha = banco()
    .prepare("SELECT texto FROM anotacoes WHERE aluno_id = ? AND aula_id = ?")
    .get(id, aula.id) as { texto: string } | undefined;
  return linha?.texto ?? "";
}
