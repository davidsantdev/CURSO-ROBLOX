// Limite de tentativas em memória, por processo (janela deslizante).
// Serve para frear quem tenta adivinhar senhas. Num servidor com vários
// processos, cada um conta separado: é uma proteção simples, não um cofre.

// Guardado no globalThis para o HMR do dev não zerar a contagem a cada edição.
type GlobalComTentativas = typeof globalThis & { __kriazuTentativas?: Map<string, number[]> };

// Falhas mais velhas que isso são esquecidas, seja qual for a janela pedida.
const RETENCAO_MS = 24 * 60 * 60_000;
const MAXIMO_POR_CHAVE = 200;
// Teto de chaves na memória: sem ele, tentar milhares de e-mails diferentes faria o mapa crescer
// sem parar. Chegar ao teto pede dezenas de milhares de tentativas (cada uma roda um scrypt), o
// que demora mais que a janela de 15 minutos: esquecer as chaves mais antigas não ajuda o ataque.
const MAXIMO_DE_CHAVES = 50_000;

function falhasPorChave(): Map<string, number[]> {
  const global = globalThis as GlobalComTentativas;
  global.__kriazuTentativas ??= new Map();
  return global.__kriazuTentativas;
}

/** true se a chave teve menos de `max` falhas dentro da janela. */
export function podeTentar(chave: string, max = 5, janelaMs = 15 * 60_000): boolean {
  const falhas = falhasPorChave().get(chave);
  if (!falhas) return true;
  const agora = Date.now();
  return falhas.filter((momento) => agora - momento < janelaMs).length < max;
}

export function registrarFalha(chave: string): void {
  const mapa = falhasPorChave();
  const agora = Date.now();
  const falhas = (mapa.get(chave) ?? []).filter((momento) => agora - momento < RETENCAO_MS);
  falhas.push(agora);
  // O Map guarda a ordem de inserção: apagar e gravar de novo leva a chave para o fim.
  // Assim as primeiras chaves são sempre as que falharam há mais tempo.
  mapa.delete(chave);
  mapa.set(chave, falhas.slice(-MAXIMO_POR_CHAVE));

  // Faxina pelo começo: tira as chaves velhas e, acima do teto, as mais antigas. Para na
  // primeira chave recente, então cada chamada custa pouco, mesmo com o mapa cheio.
  for (const [outraChave, momentos] of mapa) {
    const velha = agora - momentos[momentos.length - 1] >= RETENCAO_MS;
    if (!velha && mapa.size <= MAXIMO_DE_CHAVES) break;
    mapa.delete(outraChave);
  }
}

export function limparFalhas(chave: string): void {
  falhasPorChave().delete(chave);
}
