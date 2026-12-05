// Tokens de convite e de sessão. O token só existe no link ou no cookie:
// o banco guarda apenas o hash, então um vazamento do banco não abre contas.
import { createHash, randomBytes } from "node:crypto";

// 32 bytes em base64url sem preenchimento dão sempre 43 caracteres.
const FORMATO_TOKEN = /^[A-Za-z0-9_-]{43}$/;

/** 32 bytes aleatórios em base64url. */
export function novoToken(): string {
  return randomBytes(32).toString("base64url");
}

/** sha256 do token, em hex. */
export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

/** Recusa cedo valores que não podem ser um token nosso (evita consultas à toa). */
export function formatoDeTokenValido(token: string): boolean {
  return FORMATO_TOKEN.test(token);
}
