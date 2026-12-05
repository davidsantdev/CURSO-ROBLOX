import type { ReactNode } from "react";

const PALAVRAS = new Set([
  "and",
  "break",
  "continue",
  "do",
  "else",
  "elseif",
  "end",
  "for",
  "function",
  "if",
  "in",
  "local",
  "not",
  "or",
  "repeat",
  "return",
  "then",
  "until",
  "while",
]);
const LITERAIS = new Set(["true", "false", "nil"]);
const GLOBAIS = new Set(["game", "workspace", "script", "task", "Instance", "Enum", "math", "string", "table"]);

// Comentário | texto entre aspas | número | nome
const PADRAO = /(--.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)/g;

/** Colore uma linha de código Luau com as classes tk-* de globals.css. */
export function realcarLinha(linha: string): ReactNode[] {
  const partes: ReactNode[] = [];
  let ultimo = 0;

  for (const achado of linha.matchAll(PADRAO)) {
    const inicio = achado.index ?? 0;
    const [texto, comentario, cadeia, numero, nome] = achado;
    if (inicio > ultimo) partes.push(linha.slice(ultimo, inicio));

    let classe: string | null = null;
    if (comentario) classe = "tk-comentario";
    else if (cadeia) classe = "tk-texto";
    else if (numero) classe = "tk-numero";
    else if (nome) {
      if (PALAVRAS.has(nome)) classe = "tk-palavra";
      else if (LITERAIS.has(nome)) classe = "tk-literal";
      else if (GLOBAIS.has(nome)) classe = "tk-global";
      else if (/^\s*\(/.test(linha.slice(inicio + nome.length))) classe = "tk-funcao";
    }

    partes.push(
      classe ? (
        <span key={inicio} className={classe}>
          {texto}
        </span>
      ) : (
        texto
      ),
    );
    ultimo = inicio + texto.length;
  }

  if (ultimo < linha.length) partes.push(linha.slice(ultimo));
  return partes;
}
