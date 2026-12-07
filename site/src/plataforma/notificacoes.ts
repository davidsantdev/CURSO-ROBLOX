// Avisos do sino: conquistas novas, respostas de ajuda e recados da equipe.
// Em Server Component, chame depois de exigirAluno() (ele já avisa o Next com io()).
import { exigirAlunoExistente } from "./alunos.ts";
import { agoraIso, banco } from "./banco.ts";
import { contarCaracteres, exigirData, exigirId, limparTexto, validarTexto } from "./regras.ts";

export type TipoNotificacao = "ajuda" | "conquista" | "aviso";

export type Notificacao = {
  id: number;
  tipo: TipoNotificacao;
  titulo: string;
  texto: string | null;
  link: string | null;
  criadaEm: string;
  lida: boolean;
};

type LinhaNotificacao = {
  id: number;
  tipo: TipoNotificacao;
  titulo: string;
  texto: string | null;
  link: string | null;
  criada_em: string;
  lida_em: string | null;
};

const TIPOS: readonly TipoNotificacao[] = ["ajuda", "conquista", "aviso"];
const TITULO_MAXIMO = 120;
const TEXTO_MAXIMO = 500;
const LINK_MAXIMO = 300;
const LISTA_MAXIMA = 100;
// Só caminhos do próprio site (/painel/...): o sino nunca leva para fora nem roda "javascript:".
const LINK_INTERNO = /^\/(?![/\\])\S*$/;

/** Cria um aviso para o aluno. Lança Error se algum campo não servir. */
export function criarNotificacao(
  alunoId: number,
  dados: { tipo: TipoNotificacao; titulo: string; texto?: string | null; link?: string | null },
  agora = new Date(),
): void {
  const data = exigirData(agora);
  if (!TIPOS.includes(dados.tipo)) throw new Error("Tipo de aviso inválido.");
  const titulo = validarTexto(dados.titulo, { nome: "O título do aviso", minimo: 1, maximo: TITULO_MAXIMO });
  const texto = limparTexto(dados.texto) || null;
  if (texto && contarCaracteres(texto) > TEXTO_MAXIMO) {
    throw new Error(`O texto do aviso pode ter no máximo ${TEXTO_MAXIMO} caracteres.`);
  }
  const link = limparTexto(dados.link) || null;
  if (link && (!LINK_INTERNO.test(link) || link.length > LINK_MAXIMO)) {
    throw new Error("O link do aviso precisa ser um caminho do site, começando com /.");
  }

  const id = exigirAlunoExistente(alunoId);
  banco()
    .prepare(
      `INSERT INTO notificacoes (aluno_id, tipo, titulo, texto, link, criada_em)
       VALUES (?, ?, ?, ?, ?, ?)`,
    )
    .run(id, dados.tipo, titulo, texto, link, agoraIso(data));
}

/** Os avisos mais novos primeiro. `limite` vai de 1 a 100. */
export function listarNotificacoes(alunoId: number, limite = 10): Notificacao[] {
  const id = exigirId(alunoId, "Aluno inválido.");
  const quantos = Number.isInteger(limite) ? Math.min(Math.max(limite, 1), LISTA_MAXIMA) : 10;
  const linhas = banco()
    .prepare(
      `SELECT id, tipo, titulo, texto, link, criada_em, lida_em FROM notificacoes
       WHERE aluno_id = ? ORDER BY criada_em DESC, id DESC LIMIT ?`,
    )
    .all(id, quantos) as LinhaNotificacao[];
  // Objetos novos: as linhas do node:sqlite não têm protótipo e o React não as manda para o cliente.
  return linhas.map((linha) => ({
    id: linha.id,
    tipo: linha.tipo,
    titulo: linha.titulo,
    texto: linha.texto,
    link: linha.link,
    criadaEm: linha.criada_em,
    lida: linha.lida_em !== null,
  }));
}

export function contarNaoLidas(alunoId: number): number {
  const id = exigirId(alunoId, "Aluno inválido.");
  const { n } = banco()
    .prepare("SELECT COUNT(*) AS n FROM notificacoes WHERE aluno_id = ? AND lida_em IS NULL")
    .get(id) as { n: number };
  return Number(n);
}

export function marcarTodasComoLidas(alunoId: number, agora = new Date()): void {
  const id = exigirId(alunoId, "Aluno inválido.");
  banco()
    .prepare("UPDATE notificacoes SET lida_em = ? WHERE aluno_id = ? AND lida_em IS NULL")
    .run(agoraIso(exigirData(agora)), id);
}

/** Marca um aviso só, se ele for desse aluno. Aviso de outro aluno é ignorado. */
export function marcarComoLida(alunoId: number, notificacaoId: number, agora = new Date()): void {
  const id = exigirId(alunoId, "Aluno inválido.");
  const notificacao = exigirId(notificacaoId, "Aviso inválido.");
  banco()
    .prepare("UPDATE notificacoes SET lida_em = ? WHERE id = ? AND aluno_id = ? AND lida_em IS NULL")
    .run(agoraIso(exigirData(agora)), notificacao, id);
}
