// Ponto único para liberar e controlar o acesso ao curso.
// Quem usa: o painel do admin, o script criar-admin e os avisos de pagamento da Cakto (pedidos.ts).
//
// Em Server Component, chame `await io()` (de next/cache) antes destas funções:
// elas leem o banco (síncrono) e a hora, e o Next precisa saber que isso é por pedido.
import { agoraIso, banco, transacao } from "./banco.ts";
import { gerarHashSenha, validarSenhaNova } from "./senhas.ts";
import { formatoDeTokenValido, hashToken, novoToken } from "./tokens.ts";

export const VALIDADE_CONVITE_DIAS = 7;
const DIA_MS = 24 * 60 * 60 * 1000;
const NOME_MAXIMO = 80;
const EMAIL_MAXIMO = 254;
const FORMATO_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ERRO_CONVITE =
  "Este link de acesso não funciona mais: ele venceu ou já foi usado. Peça um link novo em “Esqueci minha senha”, na tela de entrada.";

const BOAS_VINDAS = {
  titulo: "Boas-vindas ao Kriazu!",
  texto: "Sua trilha já está pronta. Comece pela primeira aula e, se travar em alguma parte, peça ajuda.",
  link: "/painel/trilha",
};

/** Endereço público do site, sem barra no fim. */
export function urlDoSite(): string {
  return (process.env.URL_DO_SITE?.trim() || "http://localhost:3000").replace(/\/+$/, "");
}

/** Tira espaços das pontas e passa para minúsculas. */
export function normalizarEmail(email: string): string {
  return email.trim().toLowerCase();
}

function validarEmail(email: string): void {
  if (email.length > EMAIL_MAXIMO || !FORMATO_EMAIL.test(email)) {
    throw new Error("Esse e-mail não parece válido. Confira se está escrito certinho.");
  }
}

/** Tira espaços sobrando e caracteres invisíveis. Lança Error se o nome não servir (1 a 80 caracteres). */
export function limparNome(nome: string): string {
  const limpo = nome.replace(/\p{Cc}/gu, " ").replace(/\s+/g, " ").trim();
  if (!limpo) throw new Error("O nome não pode ficar vazio.");
  if ([...limpo].length > NOME_MAXIMO) {
    throw new Error(`O nome pode ter no máximo ${NOME_MAXIMO} caracteres.`);
  }
  return limpo;
}

/** Caminho da página do convite (sem o endereço do site). */
export function caminhoDoConvite(token: string): string {
  return `/convite/${token}`;
}

/**
 * Gera um convite e devolve o token. Com `substituir`, apaga os anteriores do aluno: só o
 * link mais novo funciona, então um link antigo que vazou para de valer (é o que o admin usa).
 * Sem `substituir`, o link novo convive com os outros até um deles ser usado: assim um e-mail
 * repetido não estraga o link do e-mail anterior. Usar qualquer um apaga todos (aceitarConvite).
 */
function criarConvite(alunoId: number, agora: Date, substituir: boolean): string {
  const token = novoToken();
  const db = banco();
  if (substituir) db.prepare("DELETE FROM convites WHERE aluno_id = ?").run(alunoId);
  // Faxina: convites vencidos não servem para nada.
  db.prepare("DELETE FROM convites WHERE aluno_id = ? AND expira_em <= ?").run(alunoId, agoraIso(agora));
  db.prepare(
    "INSERT INTO convites (token_hash, aluno_id, criado_em, expira_em) VALUES (?, ?, ?, ?)",
  ).run(
    hashToken(token),
    alunoId,
    agoraIso(agora),
    agoraIso(new Date(agora.getTime() + VALIDADE_CONVITE_DIAS * DIA_MS)),
  );
  return token;
}

function linkDoConvite(token: string): string {
  return `${urlDoSite()}${caminhoDoConvite(token)}`;
}

function buscarAluno(alunoId: number): { acesso_revogado_em: string | null } {
  const aluno = banco()
    .prepare("SELECT acesso_revogado_em FROM alunos WHERE id = ?")
    .get(alunoId) as { acesso_revogado_em: string | null } | undefined;
  if (!aluno) throw new Error("Aluno não encontrado.");
  return aluno;
}

/**
 * Libera o acesso: cria o aluno (ou reativa quem já existe) e gera um link de
 * convite que vale por 7 dias e uma vez só.
 *
 * Quem já existe não perde nada: o nome e o progresso ficam como estão (uma
 * compra nova pode vir com o nome do adulto que pagou), e um admin nunca vira aluno.
 */
export function liberarAcesso(dados: {
  email: string;
  nome: string;
  papel?: "aluno" | "admin";
}): { alunoId: number; link: string; novo: boolean } {
  const agora = new Date();
  const conferidos = conferirDados(dados);
  return transacao(() => {
    const { alunoId, novo } = garantirAluno(conferidos, agora);
    return { alunoId, link: linkDoConvite(criarConvite(alunoId, agora, true)), novo };
  });
}

/**
 * Igual a liberarAcesso, sem gerar link: é o que a compra pela Cakto usa. O link vai por
 * e-mail (gerado na hora do envio) ou sai da página de obrigado.
 */
export function liberarAcessoSemLink(dados: { email: string; nome: string }): { alunoId: number; novo: boolean } {
  const agora = new Date();
  const conferidos = conferirDados(dados);
  return transacao(() => garantirAluno(conferidos, agora));
}

function conferirDados(dados: { email: string; nome: string; papel?: "aluno" | "admin" }) {
  const email = normalizarEmail(dados.email);
  validarEmail(email);
  const nome = limparNome(dados.nome);
  const papel = dados.papel ?? "aluno";
  if (papel !== "aluno" && papel !== "admin") throw new Error("Papel inválido.");
  return { email, nome, papel };
}

// Cria o aluno ou reativa quem já existe. Precisa rodar dentro de uma transação.
function garantirAluno(
  dados: { email: string; nome: string; papel: "aluno" | "admin" },
  agora: Date,
): { alunoId: number; novo: boolean } {
  const db = banco();
  const existente = db.prepare("SELECT id FROM alunos WHERE email = ?").get(dados.email) as
    | { id: number }
    | undefined;

  if (existente) {
    db.prepare(
      `UPDATE alunos
       SET acesso_revogado_em = NULL,
           papel = CASE WHEN ? = 'admin' THEN 'admin' ELSE papel END
       WHERE id = ?`,
    ).run(dados.papel, existente.id);
    return { alunoId: existente.id, novo: false };
  }

  const { lastInsertRowid } = db
    .prepare("INSERT INTO alunos (email, nome, papel, criado_em) VALUES (?, ?, ?, ?)")
    .run(dados.email, dados.nome, dados.papel, agoraIso(agora));
  const alunoId = Number(lastInsertRowid);
  // INSERT direto (e não pelo módulo de notificações) para o núcleo não depender dele.
  db.prepare(
    `INSERT INTO notificacoes (aluno_id, tipo, titulo, texto, link, criada_em)
     VALUES (?, 'aviso', ?, ?, ?, ?)`,
  ).run(alunoId, BOAS_VINDAS.titulo, BOAS_VINDAS.texto, BOAS_VINDAS.link, agoraIso(agora));
  return { alunoId, novo: true };
}

/** Gera um link de convite novo (o anterior para de valer). Serve também para trocar a senha. */
export function gerarNovoLink(alunoId: number): string {
  return transacao(() => {
    if (buscarAluno(alunoId).acesso_revogado_em) {
      throw new Error("O acesso deste aluno está revogado. Reative o acesso antes de gerar um link.");
    }
    return linkDoConvite(criarConvite(alunoId, new Date(), true));
  });
}

/**
 * Gera mais um link de acesso sem invalidar os que já existem (e-mails e página de obrigado).
 * Quando o aluno usa qualquer um deles, todos param de valer.
 */
export function gerarLinkAdicional(alunoId: number, agora = new Date()): { link: string; caminho: string } {
  return transacao(() => {
    if (buscarAluno(alunoId).acesso_revogado_em) {
      throw new Error("O acesso deste aluno está revogado.");
    }
    const token = criarConvite(alunoId, agora, false);
    return { link: linkDoConvite(token), caminho: caminhoDoConvite(token) };
  });
}

/** Revoga o acesso: o aluno sai de todos os aparelhos e os links pendentes param de valer. */
export function revogarAcesso(alunoId: number): void {
  transacao(() => {
    buscarAluno(alunoId);
    const db = banco();
    db.prepare(
      "UPDATE alunos SET acesso_revogado_em = COALESCE(acesso_revogado_em, ?) WHERE id = ?",
    ).run(agoraIso(), alunoId);
    db.prepare("DELETE FROM sessoes WHERE aluno_id = ?").run(alunoId);
    // Sem isso, reativar depois faria um link antigo voltar a funcionar.
    db.prepare("DELETE FROM convites WHERE aluno_id = ?").run(alunoId);
  });
}

/** Devolve o acesso. Quem já tinha senha volta a entrar com ela; quem não tinha precisa de um link novo. */
export function reativarAcesso(alunoId: number): void {
  const { changes } = banco()
    .prepare("UPDATE alunos SET acesso_revogado_em = NULL WHERE id = ?")
    .run(alunoId);
  if (Number(changes) === 0) throw new Error("Aluno não encontrado.");
}

type LinhaConvite = {
  aluno_id: number;
  expira_em: string;
  usado_em: string | null;
  nome: string;
  email: string;
  senha_hash: string | null;
  acesso_revogado_em: string | null;
};

/** null se o convite estiver vencido, já usado, revogado ou não existir. */
export function validarConvite(
  token: string,
): { alunoId: number; nome: string; email: string; temSenha: boolean } | null {
  if (!formatoDeTokenValido(token)) return null;
  const convite = banco()
    .prepare(
      `SELECT c.aluno_id, c.expira_em, c.usado_em, a.nome, a.email, a.senha_hash, a.acesso_revogado_em
       FROM convites c JOIN alunos a ON a.id = c.aluno_id
       WHERE c.token_hash = ?`,
    )
    .get(hashToken(token)) as LinhaConvite | undefined;

  if (!convite || convite.usado_em || convite.acesso_revogado_em) return null;
  if (Date.parse(convite.expira_em) <= Date.now()) return null;
  return {
    alunoId: convite.aluno_id,
    nome: convite.nome,
    email: convite.email,
    temSenha: convite.senha_hash !== null,
  };
}

/**
 * Usa o convite: grava o nome e a senha e marca o convite como usado.
 * Desconecta os outros aparelhos (quem chamou cria a sessão nova depois).
 * Lança Error com mensagem amigável se algo não servir.
 */
export function aceitarConvite(token: string, dados: { nome: string; senha: string }): number {
  // O link vem primeiro: se ele venceu, não adianta reclamar da senha.
  if (!validarConvite(token)) throw new Error(ERRO_CONVITE);
  const nome = limparNome(dados.nome);
  validarSenhaNova(dados.senha);
  // O scrypt é lento de propósito: roda fora da transação para não segurar o banco.
  const senhaHash = gerarHashSenha(dados.senha);

  return transacao(() => {
    // Confere de novo aqui dentro: dois envios ao mesmo tempo não usam o mesmo convite.
    const convite = validarConvite(token);
    if (!convite) throw new Error(ERRO_CONVITE);
    const db = banco();
    db.prepare("UPDATE convites SET usado_em = ? WHERE token_hash = ?").run(
      agoraIso(),
      hashToken(token),
    );
    // Os outros links do aluno (de e-mails anteriores, por exemplo) param de valer aqui.
    db.prepare("DELETE FROM convites WHERE aluno_id = ? AND token_hash <> ?").run(
      convite.alunoId,
      hashToken(token),
    );
    db.prepare("UPDATE alunos SET nome = ?, senha_hash = ? WHERE id = ?").run(
      nome,
      senhaHash,
      convite.alunoId,
    );
    db.prepare("DELETE FROM sessoes WHERE aluno_id = ?").run(convite.alunoId);
    return convite.alunoId;
  });
}
