// Formatação de números e tempos para as telas da plataforma (funções puras).

/** 45 → "45 min"; 252 → "4h 12min"; 120 → "2h". */
export function formatarMinutos(minutos: number): string {
  const total = Math.max(0, Math.round(minutos));
  if (total < 60) return `${total} min`;
  const horas = Math.floor(total / 60);
  const resto = total % 60;
  return resto ? `${horas}h ${resto}min` : `${horas}h`;
}

/** Tempo aproximado em horas: 540 → "9 h"; 50 → "menos de 1 h". */
export function horasAproximadas(minutos: number): string {
  if (minutos < 60) return "menos de 1 h";
  const horas = Math.round(minutos / 6) / 10;
  return `${horas.toLocaleString("pt-BR")} h`;
}

/** "1 aula" / "3 aulas". */
export function plural(n: number, singular: string, pluralTexto: string): string {
  return `${n.toLocaleString("pt-BR")} ${n === 1 ? singular : pluralTexto}`;
}

/** Data ISO (UTC) para "5 de dez." no fuso do curso. */
export function dataCurta(iso: string): string {
  return new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "short", timeZone: "America/Sao_Paulo" }).format(
    new Date(iso),
  );
}

/** Data ISO (UTC) para "5 de dezembro de 2026" no fuso do curso. */
export function dataLonga(iso: string): string {
  return new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "America/Sao_Paulo" }).format(new Date(iso));
}

/** "maria.souza@gmail.com" → "ma•••@gmail.com": mostra o bastante para a pessoa reconhecer. */
export function mascararEmail(email: string): string {
  const [usuario, dominio] = email.split("@");
  if (!dominio) return email;
  const visivel = usuario.slice(0, Math.min(2, Math.max(1, usuario.length - 1)));
  return `${visivel}•••@${dominio}`;
}

/** 49700 → "R$ 497,00". */
export function reais(centavos: number): string {
  return (centavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
