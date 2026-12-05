// Limite de tentativas em memória, por processo (janela deslizante).
// Serve para frear quem tenta adivinhar senhas. Num servidor com vários
// processos, cada um conta separado: é uma proteção simples, não um cofre.

// Guardado no globalThis para o HMR do dev não zerar a contagem a cada edição.
type GlobalComTentativas = typeof globalThis & { __kriazuTentativas?: Map<string, number[]> };

// Falhas mais velhas que isso são esquecidas, seja qual for a janela pedida.
const RETENCAO_MS = 24 * 60 * 60_000;
const MAXIMO_POR_CHAVE = 200;
const FAXINA_ACIMA_DE = 5_000;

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
  mapa.set(chave, falhas.slice(-MAXIMO_POR_CHAVE));

  // Faxina de vez em quando, para o mapa não crescer sem parar.
  if (mapa.size > FAXINA_ACIMA_DE) {
    for (const [outraChave, momentos] of mapa) {
      if (agora - momentos[momentos.length - 1] >= RETENCAO_MS) mapa.delete(outraChave);
    }
  }
}

export function limparFalhas(chave: string): void {
  falhasPorChave().delete(chave);
}
