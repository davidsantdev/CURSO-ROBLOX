// Datas e dias no fuso do curso. Funções puras: quem chama passa a data de "agora".

export const FUSO = "America/Sao_Paulo";

const FORMATO_DIA = /^(\d{4})-(\d{2})-(\d{2})$/;
const ROTULOS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"] as const;

// en-CA porque as partes vêm como ano, mês e dia numéricos.
const formatoDiaLocal = new Intl.DateTimeFormat("en-CA", {
  timeZone: FUSO,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** Devolve o dia (YYYY-MM-DD) dessa data no fuso do curso. */
export function diaLocal(data: Date): string {
  const partes = formatoDiaLocal.formatToParts(data);
  const parte = (tipo: "year" | "month" | "day") =>
    partes.find((p) => p.type === tipo)?.value ?? "";
  return `${parte("year")}-${parte("month")}-${parte("day")}`;
}

// Um dia de calendário vira meia-noite UTC: a conta fica livre de fuso e de horário de verão.
function diaParaUtc(dia: string): number {
  const partes = FORMATO_DIA.exec(dia);
  if (!partes) throw new Error(`Dia inválido: "${dia}". Use o formato AAAA-MM-DD.`);
  return Date.UTC(Number(partes[1]), Number(partes[2]) - 1, Number(partes[3]));
}

function utcParaDia(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10);
}

/** Soma (ou subtrai) dias de calendário. */
export function somarDias(dia: string, n: number): string {
  const data = new Date(diaParaUtc(dia));
  data.setUTCDate(data.getUTCDate() + n);
  return utcParaDia(data.getTime());
}

/** 0 = domingo … 6 = sábado. */
export function diaDaSemana(dia: string): number {
  return new Date(diaParaUtc(dia)).getUTCDay();
}

/** O domingo da semana desse dia. */
export function inicioDaSemana(dia: string): string {
  return somarDias(dia, -diaDaSemana(dia));
}

/**
 * Sequência de dias seguidos com estudo.
 * `atual` termina hoje; se hoje ainda não teve estudo, termina ontem, porque a
 * sequência só quebra depois de um dia inteiro sem estudar.
 */
export function calcularSequencia(
  diasAtivos: string[],
  hoje: string,
): { atual: number; maior: number; ativoHoje: boolean } {
  const ativos = new Set(diasAtivos.filter((d) => FORMATO_DIA.test(d)));
  const ativoHoje = ativos.has(hoje);

  let atual = 0;
  let cursor = ativoHoje ? hoje : somarDias(hoje, -1);
  while (ativos.has(cursor)) {
    atual++;
    cursor = somarDias(cursor, -1);
  }

  let maior = 0;
  let corrida = 0;
  let anterior: string | null = null;
  for (const dia of [...ativos].sort()) {
    corrida = anterior !== null && somarDias(anterior, 1) === dia ? corrida + 1 : 1;
    maior = Math.max(maior, corrida);
    anterior = dia;
  }

  return { atual, maior: Math.max(maior, atual), ativoHoje };
}

/** "Dom", "Seg", "Ter", "Qua", "Qui", "Sex" ou "Sáb". */
export function rotuloDia(dia: string): string {
  return ROTULOS[diaDaSemana(dia)];
}

const formatadores = new Map<string, Intl.DateTimeFormat>();

/**
 * Formata uma data ISO em pt-BR, no fuso do curso. Sem opções: "4 de dezembro de 2026".
 * Também aceita um dia AAAA-MM-DD, que é mostrado como esse mesmo dia.
 */
export function formatarData(iso: string, opcoes?: Intl.DateTimeFormatOptions): string {
  // Meio-dia UTC cai no mesmo dia de calendário em São Paulo.
  const data = new Date(FORMATO_DIA.test(iso) ? `${iso}T12:00:00Z` : iso);
  if (Number.isNaN(data.getTime())) return iso;

  const chave = JSON.stringify(opcoes ?? null);
  let formatador = formatadores.get(chave);
  if (!formatador) {
    formatador = new Intl.DateTimeFormat("pt-BR", {
      ...(opcoes ?? { day: "numeric", month: "long", year: "numeric" }),
      timeZone: FUSO,
    });
    formatadores.set(chave, formatador);
  }
  return formatador.format(data);
}
