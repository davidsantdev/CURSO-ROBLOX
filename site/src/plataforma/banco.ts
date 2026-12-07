// Banco SQLite da plataforma (node:sqlite, síncrono).
// Roda no Next e direto no Node (scripts e testes): só imports nativos do Node.
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { DatabaseSync } from "node:sqlite";

// Datas são TEXT em ISO 8601 UTC. Dias são YYYY-MM-DD no fuso do curso.
const ESQUEMA = `
CREATE TABLE IF NOT EXISTS alunos (
  id INTEGER PRIMARY KEY,
  email TEXT NOT NULL UNIQUE COLLATE NOCASE,
  nome TEXT NOT NULL,
  senha_hash TEXT,
  papel TEXT NOT NULL DEFAULT 'aluno' CHECK (papel IN ('aluno','admin')),
  cor TEXT NOT NULL DEFAULT 'amarelo' CHECK (cor IN ('amarelo','azul','vermelho','verde','ceu')),
  meta_semanal INTEGER NOT NULL DEFAULT 3 CHECK (meta_semanal BETWEEN 1 AND 14),
  criado_em TEXT NOT NULL,
  ultimo_acesso_em TEXT,
  acesso_revogado_em TEXT
);
CREATE TABLE IF NOT EXISTS convites (
  token_hash TEXT PRIMARY KEY,
  aluno_id INTEGER NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
  criado_em TEXT NOT NULL,
  expira_em TEXT NOT NULL,
  usado_em TEXT
);
CREATE TABLE IF NOT EXISTS sessoes (
  token_hash TEXT PRIMARY KEY,
  aluno_id INTEGER NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
  criada_em TEXT NOT NULL,
  expira_em TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS aulas_progresso (
  aluno_id INTEGER NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
  aula_id TEXT NOT NULL,
  primeira_visita_em TEXT NOT NULL,
  ultima_visita_em TEXT NOT NULL,
  concluida_em TEXT,
  PRIMARY KEY (aluno_id, aula_id)
);
CREATE TABLE IF NOT EXISTS tarefas_feitas (
  aluno_id INTEGER NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
  aula_id TEXT NOT NULL,
  feita_em TEXT NOT NULL,
  link TEXT,
  comentario TEXT,
  PRIMARY KEY (aluno_id, aula_id)
);
CREATE TABLE IF NOT EXISTS quiz_tentativas (
  id INTEGER PRIMARY KEY,
  aluno_id INTEGER NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
  modulo_id TEXT NOT NULL,
  acertos INTEGER NOT NULL,
  total INTEGER NOT NULL,
  respostas TEXT NOT NULL,
  feita_em TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS atividade_diaria (
  aluno_id INTEGER NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
  dia TEXT NOT NULL,
  segundos INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (aluno_id, dia)
);
CREATE TABLE IF NOT EXISTS anotacoes (
  aluno_id INTEGER NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
  aula_id TEXT NOT NULL,
  texto TEXT NOT NULL,
  atualizada_em TEXT NOT NULL,
  PRIMARY KEY (aluno_id, aula_id)
);
CREATE TABLE IF NOT EXISTS pedidos_ajuda (
  id INTEGER PRIMARY KEY,
  aluno_id INTEGER NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
  aula_id TEXT,
  assunto TEXT NOT NULL,
  mensagem TEXT NOT NULL,
  criado_em TEXT NOT NULL,
  resposta TEXT,
  respondido_em TEXT,
  resolvido_em TEXT
);
CREATE TABLE IF NOT EXISTS notificacoes (
  id INTEGER PRIMARY KEY,
  aluno_id INTEGER NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
  tipo TEXT NOT NULL CHECK (tipo IN ('ajuda','conquista','aviso')),
  titulo TEXT NOT NULL,
  texto TEXT,
  link TEXT,
  criada_em TEXT NOT NULL,
  lida_em TEXT
);
CREATE TABLE IF NOT EXISTS conquistas_ganhas (
  aluno_id INTEGER NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
  conquista_id TEXT NOT NULL,
  ganha_em TEXT NOT NULL,
  PRIMARY KEY (aluno_id, conquista_id)
);
-- Pedidos da Cakto (um por pedido; o status é o do último aviso). Guarda só o que o
-- atendimento usa: nada de CPF, endereço ou dados do cartão.
CREATE TABLE IF NOT EXISTS pedidos (
  id TEXT PRIMARY KEY,
  ref_id TEXT,
  status TEXT NOT NULL,
  ultimo_evento TEXT NOT NULL,
  email TEXT NOT NULL COLLATE NOCASE,
  nome TEXT,
  telefone TEXT,
  produto TEXT,
  oferta_id TEXT,
  valor_centavos INTEGER,
  metodo TEXT,
  callback TEXT,
  aluno_id INTEGER REFERENCES alunos(id) ON DELETE SET NULL,
  criado_em TEXT NOT NULL,
  pago_em TEXT,
  atualizado_em TEXT NOT NULL,
  acesso_liberado_em TEXT,
  acesso_suspenso_em TEXT,
  acesso_retirado_em TEXT,
  email_cakto_falhou_em TEXT
);
-- Cada aviso recebido da Cakto e o que foi feito com ele (para conferir no admin).
CREATE TABLE IF NOT EXISTS eventos_cakto (
  id INTEGER PRIMARY KEY,
  recebido_em TEXT NOT NULL,
  evento TEXT,
  pedido_id TEXT,
  resultado TEXT NOT NULL CHECK (resultado IN ('processado','ignorado','recusado','erro')),
  detalhe TEXT
);
-- Fila de e-mails. O link de acesso não fica guardado: ele é gerado na hora do envio.
CREATE TABLE IF NOT EXISTS emails (
  id INTEGER PRIMARY KEY,
  aluno_id INTEGER NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
  tipo TEXT NOT NULL CHECK (tipo IN ('acesso','novo-link')),
  para TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('pendente','enviando','enviado','falhou','sem-provedor','cancelado')),
  tentativas INTEGER NOT NULL DEFAULT 0,
  erro TEXT,
  criado_em TEXT NOT NULL,
  atualizado_em TEXT NOT NULL,
  enviado_em TEXT
);
CREATE INDEX IF NOT EXISTS idx_pedidos_callback ON pedidos(callback);
CREATE INDEX IF NOT EXISTS idx_pedidos_aluno ON pedidos(aluno_id);
CREATE INDEX IF NOT EXISTS idx_pedidos_criado ON pedidos(criado_em);
CREATE INDEX IF NOT EXISTS idx_eventos_cakto_recebido ON eventos_cakto(recebido_em);
CREATE INDEX IF NOT EXISTS idx_emails_status ON emails(status);
CREATE INDEX IF NOT EXISTS idx_emails_aluno ON emails(aluno_id);
CREATE INDEX IF NOT EXISTS idx_sessoes_aluno ON sessoes(aluno_id);
CREATE INDEX IF NOT EXISTS idx_convites_aluno ON convites(aluno_id);
CREATE INDEX IF NOT EXISTS idx_quiz_aluno ON quiz_tentativas(aluno_id, modulo_id);
CREATE INDEX IF NOT EXISTS idx_ajuda_aluno ON pedidos_ajuda(aluno_id);
CREATE INDEX IF NOT EXISTS idx_notificacoes_aluno ON notificacoes(aluno_id, lida_em);
`;

// O singleton fica no globalThis para sobreviver ao HMR do dev e para ser o
// mesmo em todas as camadas do Next (cada camada carrega o módulo de novo).
type GlobalComBanco = typeof globalThis & { __kriazuBanco?: DatabaseSync };

/** Caminho do arquivo do banco. KRIAZU_BANCO sobrescreve (os testes usam isso). */
export function caminhoDoBanco(): string {
  return process.env.KRIAZU_BANCO || join(process.cwd(), "dados", "plataforma.db");
}

export function banco(): DatabaseSync {
  const global = globalThis as GlobalComBanco;
  if (global.__kriazuBanco?.isOpen) return global.__kriazuBanco;

  const arquivo = caminhoDoBanco();
  mkdirSync(dirname(arquivo), { recursive: true });
  const db = new DatabaseSync(arquivo);
  // busy_timeout vem primeiro para valer também na troca para WAL, caso
  // outro processo (o servidor e um script, por exemplo) esteja com o banco aberto.
  db.exec("PRAGMA busy_timeout = 5000; PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;");
  db.exec(ESQUEMA);
  global.__kriazuBanco = db;
  return db;
}

/** Fecha o banco (útil no fim de scripts e testes). A próxima chamada a banco() abre de novo. */
export function fecharBanco(): void {
  const global = globalThis as GlobalComBanco;
  if (global.__kriazuBanco?.isOpen) global.__kriazuBanco.close();
  global.__kriazuBanco = undefined;
}

export function agoraIso(agora = new Date()): string {
  return agora.toISOString();
}

/**
 * Roda `fn` numa transação (BEGIN IMMEDIATE / COMMIT / ROLLBACK).
 * Se já existir uma transação aberta, usa um SAVEPOINT: um erro aqui dentro
 * desfaz só esta parte, e a transação de fora decide o resto.
 * `fn` precisa ser síncrona, porque o node:sqlite é síncrono.
 */
export function transacao<T>(fn: () => T): T {
  const db = banco();
  const aninhada = db.isTransaction;
  db.exec(aninhada ? "SAVEPOINT kriazu_aninhada" : "BEGIN IMMEDIATE");
  try {
    const resultado = fn();
    if (resultado instanceof Promise) {
      throw new Error("transacao() só aceita funções síncronas.");
    }
    db.exec(aninhada ? "RELEASE kriazu_aninhada" : "COMMIT");
    return resultado;
  } catch (erro) {
    // Alguns erros do SQLite já desfazem a transação sozinhos: só desfaz se ainda estiver aberta.
    if (db.isTransaction) {
      db.exec(aninhada ? "ROLLBACK TO kriazu_aninhada; RELEASE kriazu_aninhada" : "ROLLBACK");
    }
    throw erro;
  }
}
