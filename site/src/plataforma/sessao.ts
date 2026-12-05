import "server-only";

import { cookies } from "next/headers";
import { agoraIso, banco } from "@/plataforma/banco";
import { formatoDeTokenValido, hashToken, novoToken } from "@/plataforma/tokens";

// O proxy (src/proxy.ts) repete este nome: se mudar aqui, mude lá também.
export const NOME_COOKIE = "kriazu_sessao";

const VALIDADE_SEGUNDOS = 30 * 24 * 60 * 60;

const opcoesDoCookie = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
};

/**
 * Cria a sessão: o banco guarda só o hash do token, o cookie guarda o token.
 * Só funciona em Server Action ou Route Handler (onde dá para gravar cookies).
 */
export async function criarSessao(alunoId: number): Promise<void> {
  const loja = await cookies();
  const token = novoToken();
  const tokenHash = hashToken(token);
  const agora = new Date();
  const db = banco();

  // Aproveita para tirar as sessões vencidas de todo mundo: a tabela fica pequena.
  db.prepare("DELETE FROM sessoes WHERE expira_em <= ?").run(agoraIso(agora));
  db.prepare(
    "INSERT INTO sessoes (token_hash, aluno_id, criada_em, expira_em) VALUES (?, ?, ?, ?)",
  ).run(
    tokenHash,
    alunoId,
    agoraIso(agora),
    agoraIso(new Date(agora.getTime() + VALIDADE_SEGUNDOS * 1000)),
  );

  try {
    loja.set(NOME_COOKIE, token, { ...opcoesDoCookie, maxAge: VALIDADE_SEGUNDOS });
  } catch (erro) {
    // Se o cookie não pôde ser gravado, não deixa uma sessão órfã no banco.
    db.prepare("DELETE FROM sessoes WHERE token_hash = ?").run(tokenHash);
    throw erro;
  }
}

/** O token do cookie, ou null se não houver um que pareça válido. */
export async function lerTokenDaSessao(): Promise<string | null> {
  const token = (await cookies()).get(NOME_COOKIE)?.value;
  return token && formatoDeTokenValido(token) ? token : null;
}

/** Sai: apaga a sessão do banco e o cookie. Só em Server Action ou Route Handler. */
export async function encerrarSessao(): Promise<void> {
  const loja = await cookies();
  const token = loja.get(NOME_COOKIE)?.value;
  if (token) {
    banco().prepare("DELETE FROM sessoes WHERE token_hash = ?").run(hashToken(token));
  }
  loja.delete({ name: NOME_COOKIE, ...opcoesDoCookie });
}
