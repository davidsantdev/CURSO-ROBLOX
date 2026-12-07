import "server-only";

import { banco } from "@/plataforma/banco";

/** Minutos de estudo por dia (AAAA-MM-DD) desde um dia, para o mapa de constância e as semanas. */
export function minutosPorDia(alunoId: number, desde: string): Map<string, number> {
  const linhas = banco()
    .prepare("SELECT dia, segundos FROM atividade_diaria WHERE aluno_id = ? AND dia >= ?")
    .all(alunoId, desde) as { dia: string; segundos: number }[];
  return new Map(linhas.map((linha) => [linha.dia, Math.round(Number(linha.segundos) / 60)]));
}
