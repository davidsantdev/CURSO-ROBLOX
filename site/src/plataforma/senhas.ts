// Hash de senha com scrypt. O formato guarda os parâmetros junto do hash,
// assim dá para endurecer os parâmetros no futuro sem quebrar senhas antigas.
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

export const SENHA_MINIMA = 8;
export const SENHA_MAXIMA = 128;

const N = 16384;
const R = 8;
const P = 1;
const TAMANHO_HASH = 64;
const TAMANHO_SAL = 16;

// Normaliza o Unicode para a mesma senha digitada em aparelhos diferentes dar o mesmo hash.
function normalizar(senha: string): string {
  return senha.normalize("NFKC");
}

function scrypt(senha: string, sal: Buffer, tamanho: number, n: number, r: number, p: number) {
  // O scrypt usa 128 * n * r bytes de memória: o limite padrão do Node pode ser curto.
  return scryptSync(normalizar(senha), sal, tamanho, { N: n, r, p, maxmem: 256 * n * r });
}

// Usado quando não há hash para comparar: gasta o mesmo tempo de uma conferência
// de verdade, para o tempo de resposta não revelar se a conta existe.
const SAL_FALSO = Buffer.alloc(TAMANHO_SAL, 7);
function simularConferencia(senha: string): false {
  scrypt(senha, SAL_FALSO, TAMANHO_HASH, N, R, P);
  return false;
}

/** Formato: scrypt$16384$8$1$<salBase64>$<hashBase64> */
export function gerarHashSenha(senha: string): string {
  const sal = randomBytes(TAMANHO_SAL);
  const hash = scrypt(senha, sal, TAMANHO_HASH, N, R, P);
  return `scrypt$${N}$${R}$${P}$${sal.toString("base64")}$${hash.toString("base64")}`;
}

export function conferirSenha(senha: string, hash: string | null): boolean {
  if (!hash) return simularConferencia(senha);

  const partes = hash.split("$");
  if (partes.length !== 6 || partes[0] !== "scrypt") return simularConferencia(senha);
  const n = Number(partes[1]);
  const r = Number(partes[2]);
  const p = Number(partes[3]);
  // Limites folgados para endurecer no futuro, mas sem deixar um hash estragado pedir gigabytes.
  const parametrosValidos =
    Number.isInteger(n) && n > 1 && n <= 2 ** 17 && (n & (n - 1)) === 0 &&
    Number.isInteger(r) && r >= 1 && r <= 16 &&
    Number.isInteger(p) && p >= 1 && p <= 16;
  const sal = Buffer.from(partes[4], "base64");
  const esperado = Buffer.from(partes[5], "base64");
  // timingSafeEqual de dois buffers vazios dá true: por isso o hash vazio é recusado aqui.
  if (!parametrosValidos || sal.length === 0 || esperado.length === 0) {
    return simularConferencia(senha);
  }

  const calculado = scrypt(senha, sal, esperado.length, n, r, p);
  return timingSafeEqual(calculado, esperado);
}

/** Lança um Error com mensagem amigável se a senha nova não servir. */
export function validarSenhaNova(senha: string): void {
  // Conta caracteres de verdade (um emoji conta como 1).
  const tamanho = [...senha].length;
  if (tamanho < SENHA_MINIMA) {
    throw new Error(`A senha precisa ter pelo menos ${SENHA_MINIMA} caracteres.`);
  }
  if (tamanho > SENHA_MAXIMA) {
    throw new Error(`A senha pode ter no máximo ${SENHA_MAXIMA} caracteres.`);
  }
  if (senha.trim() === "") {
    throw new Error("A senha não pode ser feita só de espaços.");
  }
}
