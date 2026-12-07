/**
 * A grade do curso: os 12 módulos, as 48 aulas em ordem (a trilha) e as buscas por id.
 * Roda no Next e direto no Node (os scripts usam), por isso os imports são relativos
 * com ".ts", os tipos vêm com `import type` e nada aqui importa next ou react.
 */
import type { AulaNaTrilha, Modulo } from "./tipos.ts";
import { GRADE } from "./grade.ts";
import { m01 } from "./modulos/m01.ts";
import { m02 } from "./modulos/m02.ts";
import { m03 } from "./modulos/m03.ts";
import { m04 } from "./modulos/m04.ts";
import { m05 } from "./modulos/m05.ts";
import { m06 } from "./modulos/m06.ts";
import { m07 } from "./modulos/m07.ts";
import { m08 } from "./modulos/m08.ts";
import { m09 } from "./modulos/m09.ts";
import { m10 } from "./modulos/m10.ts";
import { m11 } from "./modulos/m11.ts";
import { m12 } from "./modulos/m12.ts";

export type { Aula, AulaNaTrilha, CorTijolo, Modulo, Pergunta, Tarefa } from "./tipos.ts";

export const nomeDoCurso = "Criar jogos no Roblox com IA";

/** Os 12 módulos, na ordem do curso. */
export const curso: Modulo[] = [m01, m02, m03, m04, m05, m06, m07, m08, m09, m10, m11, m12];

// O id da aula vai no endereço (/painel/aulas/<id>) e é a chave do progresso no banco.
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Confere a grade assim que este arquivo carrega. Um erro aqui aparece na hora (no dev,
 * no build e nos scripts) em vez de virar uma aula sumida ou um quiz sem resposta certa.
 */
function validarCurso(modulos: Modulo[]): void {
  const idsDeAula = new Set<string>();

  modulos.forEach((modulo, i) => {
    const numero = i + 1;
    const id = `m${String(numero).padStart(2, "0")}`;
    if (modulo.id !== id || modulo.numero !== numero) {
      throw new Error(
        `Curso: o ${numero}º módulo precisa ter id "${id}" e número ${numero}, mas tem id "${modulo.id}" e número ${modulo.numero}.`,
      );
    }
    if (modulo.aulas.length !== 4) {
      throw new Error(`Curso: o módulo ${id} precisa ter 4 aulas, mas tem ${modulo.aulas.length}.`);
    }

    for (const aula of modulo.aulas) {
      if (!SLUG.test(aula.id)) {
        throw new Error(
          `Curso: o id de aula "${aula.id}" (módulo ${id}) precisa ser um slug: letras minúsculas sem acento, números e hífens.`,
        );
      }
      if (idsDeAula.has(aula.id)) {
        throw new Error(`Curso: o id de aula "${aula.id}" aparece mais de uma vez (de novo no módulo ${id}).`);
      }
      idsDeAula.add(aula.id);
    }

    modulo.quiz.forEach(({ correta, opcoes }, p) => {
      if (!Number.isInteger(correta) || correta < 0 || correta >= opcoes.length) {
        throw new Error(
          `Curso: na pergunta ${p + 1} do quiz do módulo ${id}, "correta" vale ${correta}, mas as opções vão de 0 a ${opcoes.length - 1}.`,
        );
      }
    });
  });
}

/**
 * O site de vendas mostra a grade pública (grade.ts), que não importa este arquivo para o
 * conteúdo pago não ir para o navegador. Por isso os títulos existem nos dois lugares, e aqui
 * conferimos que batem: ids, títulos, projeto e ordem.
 */
function conferirGradePublica(modulos: Modulo[]): void {
  const mudeOsDois = "Mude src/curso/grade.ts e o arquivo do módulo juntos.";
  if (GRADE.length !== modulos.length) {
    throw new Error(`Curso: grade.ts tem ${GRADE.length} módulos, mas o curso tem ${modulos.length}. ${mudeOsDois}`);
  }
  modulos.forEach((modulo, i) => {
    const publico = GRADE[i];
    if (publico.id !== modulo.id || publico.titulo !== modulo.titulo || publico.projeto !== modulo.projeto) {
      throw new Error(
        `Curso: o módulo ${modulo.id} ("${modulo.titulo}") não bate com a grade pública ("${publico.titulo}"). ${mudeOsDois}`,
      );
    }
    if (publico.aulas.length !== modulo.aulas.length) {
      throw new Error(`Curso: o módulo ${modulo.id} tem outro número de aulas em grade.ts. ${mudeOsDois}`);
    }
    modulo.aulas.forEach((aula, j) => {
      const aulaPublica = publico.aulas[j];
      if (aulaPublica.id !== aula.id || aulaPublica.titulo !== aula.titulo) {
        throw new Error(
          `Curso: a aula ${j + 1} do módulo ${modulo.id} ("${aula.titulo}") não bate com grade.ts ("${aulaPublica.titulo}"). ${mudeOsDois}`,
        );
      }
    });
  });
}

validarCurso(curso);
conferirGradePublica(curso);

/** Todas as aulas, na ordem em que o aluno faz o curso. */
export const trilha: AulaNaTrilha[] = curso
  .flatMap((modulo) => modulo.aulas.map((aula, i) => ({ ...aula, modulo, posicaoNoModulo: i + 1 })))
  .map((aula, i) => ({ ...aula, posicao: i + 1 }));

const mapaDeAulas = new Map(trilha.map((aula) => [aula.id, aula]));
const mapaDeModulos = new Map(curso.map((modulo) => [modulo.id, modulo]));

export function aulaPorId(id: string): AulaNaTrilha | undefined {
  return mapaDeAulas.get(id);
}

export function moduloPorId(id: string): Modulo | undefined {
  return mapaDeModulos.get(id);
}

/** A aula que vem depois na trilha, mesmo que seja de outro módulo. Depois da última, undefined. */
export function aulaSeguinte(id: string): AulaNaTrilha | undefined {
  const aula = mapaDeAulas.get(id);
  // `posicao` começa em 1, então ela já é o índice da aula seguinte.
  return aula ? trilha[aula.posicao] : undefined;
}

/** A aula que vem antes na trilha, mesmo que seja de outro módulo. Antes da primeira, undefined. */
export function aulaAnterior(id: string): AulaNaTrilha | undefined {
  const aula = mapaDeAulas.get(id);
  return aula && aula.posicao > 1 ? trilha[aula.posicao - 2] : undefined;
}

export const totalAulas: number = trilha.length;
/** Toda aula tem uma tarefa prática (o campo é obrigatório). */
export const totalTarefas: number = trilha.length;
export const totalPerguntas: number = curso.reduce((soma, modulo) => soma + modulo.quiz.length, 0);
/** Soma da duração estimada dos vídeos de todas as aulas. */
export const minutosDoCurso: number = trilha.reduce((soma, aula) => soma + aula.minutos, 0);
