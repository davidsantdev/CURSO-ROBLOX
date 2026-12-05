import "server-only";

import { io } from "next/cache";
import { redirect } from "next/navigation";
import { cache } from "react";
import { agoraIso, banco } from "@/plataforma/banco";
import { CORES, type Cor } from "@/plataforma/conta";
import { lerTokenDaSessao } from "@/plataforma/sessao";
import { hashToken } from "@/plataforma/tokens";

export type AlunoLogado = {
  id: number;
  nome: string;
  primeiroNome: string;
  email: string;
  papel: "aluno" | "admin";
  cor: Cor;
  metaSemanal: number;
};

type LinhaSessao = {
  id: number;
  nome: string;
  email: string;
  papel: string;
  cor: string;
  meta_semanal: number;
  tem_senha: number;
  ultimo_acesso_em: string | null;
  acesso_revogado_em: string | null;
  expira_em: string;
};

const UMA_HORA_MS = 60 * 60 * 1000;

/**
 * O aluno da sessão atual, ou null. O `cache` do React faz a consulta rodar
 * uma vez só por renderização, mesmo que vários componentes chamem.
 */
export const alunoAtual = cache(async (): Promise<AlunoLogado | null> => {
  const token = await lerTokenDaSessao();
  if (!token) return null;

  // Daqui para baixo tem banco síncrono e leitura da hora. O io() diz ao Next
  // que isso é por pedido: sem ele, o prerender (inclusive o prefetch parcial)
  // rodaria este trecho e congelaria o resultado. Quem chama alunoAtual,
  // exigirAluno ou exigirAdmin já pode ler o banco e a hora logo depois.
  await io();

  const db = banco();
  const tokenHash = hashToken(token);
  const linha = db
    .prepare(
      `SELECT a.id, a.nome, a.email, a.papel, a.cor, a.meta_semanal,
              a.senha_hash IS NOT NULL AS tem_senha,
              a.ultimo_acesso_em, a.acesso_revogado_em, s.expira_em
       FROM sessoes s JOIN alunos a ON a.id = s.aluno_id
       WHERE s.token_hash = ?`,
    )
    .get(tokenHash) as LinhaSessao | undefined;
  if (!linha) return null;

  const agora = new Date();
  if (Date.parse(linha.expira_em) <= agora.getTime()) {
    db.prepare("DELETE FROM sessoes WHERE token_hash = ?").run(tokenHash);
    return null;
  }
  if (linha.acesso_revogado_em || !linha.tem_senha) return null;

  // No máximo uma escrita por hora, para não gravar no banco a cada página.
  const ultimoAcesso = linha.ultimo_acesso_em ? Date.parse(linha.ultimo_acesso_em) || 0 : 0;
  if (agora.getTime() - ultimoAcesso >= UMA_HORA_MS) {
    db.prepare("UPDATE alunos SET ultimo_acesso_em = ? WHERE id = ?").run(agoraIso(agora), linha.id);
  }

  return {
    id: linha.id,
    nome: linha.nome,
    primeiroNome: linha.nome.split(" ")[0] || linha.nome,
    email: linha.email,
    papel: linha.papel === "admin" ? "admin" : "aluno",
    cor: CORES.find((cor) => cor === linha.cor) ?? "amarelo",
    metaSemanal: linha.meta_semanal,
  };
});

/** O aluno logado. Sem login, vai para /entrar. */
export async function exigirAluno(): Promise<AlunoLogado> {
  const aluno = await alunoAtual();
  if (!aluno) redirect("/entrar");
  return aluno;
}

/** O admin logado. Sem login vai para /entrar; aluno comum vai para /painel. */
export async function exigirAdmin(): Promise<AlunoLogado> {
  const aluno = await exigirAluno();
  if (aluno.papel !== "admin") redirect("/painel");
  return aluno;
}
