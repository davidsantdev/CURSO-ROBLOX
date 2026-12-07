import "server-only";

import { curso, type CorTijolo } from "@/curso";

export type AulaEncontrada = { id: string; titulo: string; trecho: string; onde: string };
export type GrupoEncontrado = { numero: number; titulo: string; cor: CorTijolo; aulas: AulaEncontrada[] };

/** Tira acentos e maiúsculas sem mudar o tamanho do texto (cada letra continua no mesmo lugar). */
export function normalizarLetras(texto: string): string {
  return Array.from(texto, (letra) => (letra.normalize("NFD")[0] ?? letra).toLowerCase()).join("");
}

/** Busca nas aulas (título, resumo, objetivos, tarefa e pedido para a IA), agrupando por módulo. */
export function buscarNoCurso(termo: string): GrupoEncontrado[] {
  const alvo = normalizarLetras(termo.trim());
  if (alvo.length < 2) return [];

  const grupos: GrupoEncontrado[] = [];
  for (const modulo of curso) {
    const aulas: AulaEncontrada[] = [];
    for (const aula of modulo.aulas) {
      const campos: [string, string][] = [
        ["título", aula.titulo],
        ["resumo", aula.resumo],
        ...aula.objetivos.map((o): [string, string] => ["objetivo", o]),
        ["tarefa", `${aula.tarefa.titulo}: ${aula.tarefa.texto}`],
        ["pedido para a IA", aula.pedidoIA ?? ""],
        ["módulo", modulo.titulo],
      ];
      const achado = campos.find(([, texto]) => normalizarLetras(texto).includes(alvo));
      if (achado) {
        aulas.push({
          id: aula.id,
          titulo: aula.titulo,
          onde: achado[0],
          trecho: achado[0] === "título" ? aula.resumo : achado[1],
        });
      }
    }
    if (aulas.length) grupos.push({ numero: modulo.numero, titulo: modulo.titulo, cor: modulo.cor, aulas });
  }
  return grupos;
}
