// Pedidos de ajuda: o aluno pergunta, a equipe responde pelo admin e o aviso chega no sino.
// Em Server Component ou Action, chame depois de exigirAluno() ou exigirAdmin().
import { exigirAlunoExistente } from "./alunos.ts";
import { agoraIso, banco, transacao } from "./banco.ts";
import { criarNotificacao } from "./notificacoes.ts";
import { registrarAtividade } from "./registros.ts";
import { exigirAula, exigirData, exigirId, LIMITES, SQL_PEDIDO_ABERTO, statusDoPedido, validarTexto } from "./regras.ts";
import type { StatusPedido } from "./regras.ts";

export type PedidoAjuda = {
  id: number;
  alunoId: number;
  aulaId: string | null;
  assunto: string;
  mensagem: string;
  criadoEm: string;
  resposta: string | null;
  respondidoEm: string | null;
  resolvidoEm: string | null;
  status: StatusPedido;
};

export type PedidoComAluno = PedidoAjuda & { aluno: { id: number; nome: string; email: string } };

type LinhaPedido = {
  id: number;
  aluno_id: number;
  aula_id: string | null;
  assunto: string;
  mensagem: string;
  criado_em: string;
  resposta: string | null;
  respondido_em: string | null;
  resolvido_em: string | null;
};

const ERRO_PEDIDO = "Pedido de ajuda não encontrado.";
const HORA_MS = 60 * 60 * 1000;
// Mesmo pedido de novo nesse intervalo é clique duplo ou reenvio do formulário.
const JANELA_REPETIDO_MS = 10 * 60 * 1000;

const COLUNAS =
  "p.id, p.aluno_id, p.aula_id, p.assunto, p.mensagem, p.criado_em, p.resposta, p.respondido_em, p.resolvido_em";

// Objetos novos: as linhas do node:sqlite não têm protótipo e o React não as manda para o cliente.
function paraPedido(linha: LinhaPedido): PedidoAjuda {
  return {
    id: linha.id,
    alunoId: linha.aluno_id,
    aulaId: linha.aula_id,
    assunto: linha.assunto,
    mensagem: linha.mensagem,
    criadoEm: linha.criado_em,
    resposta: linha.resposta,
    respondidoEm: linha.respondido_em,
    resolvidoEm: linha.resolvido_em,
    status: statusDoPedido({ resposta: linha.resposta, resolvidoEm: linha.resolvido_em }),
  };
}

/**
 * Cria o pedido e devolve o id. O assunto tem de 3 a 120 caracteres e a mensagem de 10 a 2000;
 * `aulaId`, se vier, precisa existir no curso. Conta como dia de estudo e confere as conquistas.
 * O mesmo pedido mandado de novo em 10 minutos devolve o id do primeiro (clique duplo), e cada
 * aluno manda no máximo 10 pedidos em 24 horas, para a fila da equipe não encher.
 */
export function criarPedidoAjuda(
  alunoId: number,
  dados: { assunto: string; mensagem: string; aulaId?: string | null },
  agora = new Date(),
): number {
  const data = exigirData(agora);
  const assunto = validarTexto(dados.assunto, { nome: "O assunto", ...LIMITES.assuntoAjuda });
  const mensagem = validarTexto(dados.mensagem, { nome: "A mensagem", ...LIMITES.mensagemAjuda });
  const aulaId = dados.aulaId ? exigirAula(dados.aulaId).id : null;

  return transacao(() => {
    const id = exigirAlunoExistente(alunoId);
    const db = banco();
    const repetido = db
      .prepare(
        `SELECT id FROM pedidos_ajuda
         WHERE aluno_id = ? AND assunto = ? AND mensagem = ? AND aula_id IS ?
           AND resolvido_em IS NULL AND criado_em >= ?
         ORDER BY id DESC LIMIT 1`,
      )
      .get(id, assunto, mensagem, aulaId, agoraIso(new Date(data.getTime() - JANELA_REPETIDO_MS))) as
      | { id: number }
      | undefined;
    if (repetido) return repetido.id;

    const { n: recentes } = db
      .prepare("SELECT COUNT(*) AS n FROM pedidos_ajuda WHERE aluno_id = ? AND criado_em > ?")
      .get(id, agoraIso(new Date(data.getTime() - 24 * HORA_MS))) as { n: number };
    if (Number(recentes) >= LIMITES.pedidosAjudaPor24h) {
      throw new Error(
        "Você já mandou muitos pedidos hoje, e a equipe vai responder todos. Espere um pouquinho antes de mandar outro.",
      );
    }

    const { lastInsertRowid } = db
      .prepare(
        "INSERT INTO pedidos_ajuda (aluno_id, aula_id, assunto, mensagem, criado_em) VALUES (?, ?, ?, ?, ?)",
      )
      .run(id, aulaId, assunto, mensagem, agoraIso(data));
    registrarAtividade(id, 0, data);
    return Number(lastInsertRowid);
  });
}

/** Os pedidos do aluno, do mais novo para o mais antigo. */
export function listarPedidosDoAluno(alunoId: number): PedidoAjuda[] {
  const id = exigirId(alunoId, "Aluno inválido.");
  const linhas = banco()
    .prepare(`SELECT ${COLUNAS} FROM pedidos_ajuda p WHERE p.aluno_id = ? ORDER BY p.criado_em DESC, p.id DESC`)
    .all(id) as LinhaPedido[];
  return linhas.map(paraPedido);
}

/**
 * Pedidos para o admin, com o aluno de cada um.
 * - "abertos": os que esperam a primeira resposta, do mais antigo para o mais novo (quem espera há mais tempo vem antes);
 * - "todos": todos, do mais novo para o mais antigo.
 */
export function listarPedidos(filtro: "abertos" | "todos", limite = 200): PedidoComAluno[] {
  if (filtro !== "abertos" && filtro !== "todos") throw new Error("Filtro de pedidos inválido.");
  const quantos = Number.isInteger(limite) ? Math.min(Math.max(limite, 1), 1000) : 200;
  const sql =
    filtro === "abertos"
      ? `WHERE ${SQL_PEDIDO_ABERTO} ORDER BY p.criado_em ASC, p.id ASC`
      : "ORDER BY p.criado_em DESC, p.id DESC";
  const linhas = banco()
    .prepare(
      `SELECT ${COLUNAS}, a.nome AS aluno_nome, a.email AS aluno_email
       FROM pedidos_ajuda p JOIN alunos a ON a.id = p.aluno_id ${sql} LIMIT ?`,
    )
    .all(quantos) as (LinhaPedido & { aluno_nome: string; aluno_email: string })[];
  return linhas.map((linha) => ({
    ...paraPedido(linha),
    aluno: { id: linha.aluno_id, nome: linha.aluno_nome, email: linha.aluno_email },
  }));
}

/**
 * Grava a resposta da equipe (de 2 a 4000 caracteres) e avisa o aluno no sino.
 * Responder de novo troca a resposta (serve para corrigir) e avisa de novo.
 */
export function responderPedido(pedidoId: number, resposta: string, agora = new Date()): void {
  const id = exigirId(pedidoId, ERRO_PEDIDO);
  const data = exigirData(agora);
  const texto = validarTexto(resposta, { nome: "A resposta", ...LIMITES.respostaAjuda });
  transacao(() => {
    const db = banco();
    const pedido = db.prepare("SELECT aluno_id, assunto FROM pedidos_ajuda WHERE id = ?").get(id) as
      | { aluno_id: number; assunto: string }
      | undefined;
    if (!pedido) throw new Error(ERRO_PEDIDO);
    db.prepare("UPDATE pedidos_ajuda SET resposta = ?, respondido_em = ? WHERE id = ?").run(
      texto,
      agoraIso(data),
      id,
    );
    criarNotificacao(
      pedido.aluno_id,
      {
        tipo: "ajuda",
        titulo: "Sua dúvida foi respondida!",
        texto: `A equipe Kriazu respondeu ao seu pedido "${pedido.assunto}".`,
        link: "/painel/ajuda",
      },
      data,
    );
  });
}

/**
 * Marca o pedido como resolvido (marcar de novo mantém a data da primeira vez).
 * Com `alunoId`, só resolve se o pedido for desse aluno; senão lança o mesmo erro de
 * pedido inexistente, para não revelar pedidos de outros.
 */
export function marcarResolvido(pedidoId: number, alunoId?: number, agora = new Date()): void {
  const id = exigirId(pedidoId, ERRO_PEDIDO);
  const dono = alunoId === undefined ? null : exigirId(alunoId, "Aluno inválido.");
  const { changes } = banco()
    .prepare(
      `UPDATE pedidos_ajuda SET resolvido_em = COALESCE(resolvido_em, ?)
       WHERE id = ? AND (? IS NULL OR aluno_id = ?)`,
    )
    .run(agoraIso(exigirData(agora)), id, dono, dono);
  if (Number(changes) === 0) throw new Error(ERRO_PEDIDO);
}
