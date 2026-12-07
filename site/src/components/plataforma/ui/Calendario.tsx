import { Icone } from "../Icones";

type Props = {
  ano: number;
  /** De 1 a 12. */
  mes: number;
  /** "YYYY-MM-DD" no fuso do curso. Vem de quem chama: o calendário nunca lê o relógio. */
  hoje: string;
  diasAtivos: string[];
  /** Dias com um recado, ex.: { "2026-12-10": "Quiz do módulo 2" }. */
  destaques?: Record<string, string>;
};

const MESES = [
  "janeiro",
  "fevereiro",
  "março",
  "abril",
  "maio",
  "junho",
  "julho",
  "agosto",
  "setembro",
  "outubro",
  "novembro",
  "dezembro",
];
const SEMANA = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];

/** Dia da semana (0 = domingo) pelo algoritmo de Sakamoto: conta pura, sem Date nem fuso. */
function diaDaSemana(ano: number, mes: number, dia: number) {
  const t = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4];
  const a = mes < 3 ? ano - 1 : ano;
  return (a + Math.floor(a / 4) - Math.floor(a / 100) + Math.floor(a / 400) + t[mes - 1] + dia) % 7;
}

function diasNoMes(ano: number, mes: number) {
  if (mes === 2) return (ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0 ? 29 : 28;
  return [4, 6, 9, 11].includes(mes) ? 30 : 31;
}

const doisDigitos = (n: number) => String(n).padStart(2, "0");

/**
 * Calendário do mês. Dia de estudo fica verde com check; hoje tem contorno vermelho e grosso;
 * dia com destaque ganha um pino amarelo e o recado aparece na lista embaixo.
 */
export function Calendario({ ano, mes, hoje, diasAtivos, destaques = {} }: Props) {
  const prefixo = `${ano}-${doisDigitos(mes)}-`;
  const ativos = new Set(diasAtivos);
  const total = diasNoMes(ano, mes);
  const primeiro = diaDaSemana(ano, mes, 1);
  const nomeDoMes = `${MESES[mes - 1]} de ${ano}`;
  const diasDeEstudo = diasAtivos.filter((dia) => dia.startsWith(prefixo)).length;
  const recados = Object.entries(destaques)
    .filter(([dia]) => dia.startsWith(prefixo))
    .sort(([a], [b]) => a.localeCompare(b));

  // Células da grade: null nas casas antes do dia 1 e depois do último dia.
  const casas: (number | null)[] = [
    ...Array.from({ length: primeiro }, () => null),
    ...Array.from({ length: total }, (_, i) => i + 1),
  ];
  while (casas.length % 7 !== 0) casas.push(null);
  const semanas = Array.from({ length: casas.length / 7 }, (_, i) => casas.slice(i * 7, i * 7 + 7));

  return (
    <div className="min-w-0">
      <div aria-hidden="true" className="mb-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <p className="titulo-bloco text-[1.0625rem] first-letter:uppercase">{nomeDoMes}</p>
        <p className="text-[0.875rem] text-tinta-suave">
          {diasDeEstudo === 1 ? "1 dia de estudo" : `${diasDeEstudo} dias de estudo`}
        </p>
      </div>

      <table className="w-full table-fixed border-separate border-spacing-1">
        <caption className="sr-only">
          {nomeDoMes}: {diasDeEstudo === 1 ? "1 dia de estudo" : `${diasDeEstudo} dias de estudo`}
        </caption>
        <thead>
          <tr>
            {SEMANA.map((nome) => (
              <th key={nome} scope="col" className="pb-1 text-[0.75rem] font-bold text-tinta-suave">
                <span aria-hidden="true">{nome[0]}</span>
                <span className="sr-only">{nome}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {semanas.map((semana, i) => (
            <tr key={i}>
              {semana.map((dia, j) => {
                if (dia === null) return <td key={j} />;
                const data = `${prefixo}${doisDigitos(dia)}`;
                const ativo = ativos.has(data);
                const ehHoje = data === hoje;
                const futuro = data > hoje;
                const recado = destaques[data];

                // Uma classe de cada tipo por estado, para nenhuma brigar com outra.
                // O dia com destaque ganha casa visível: sem ela, o pino do canto parece ser do vizinho.
                const borda = ehHoje
                  ? "border-3 border-vermelho"
                  : ativo
                    ? "border-2 border-tinta"
                    : recado
                      ? "border-2 border-tinta/20"
                      : "border-2 border-transparent";
                const fundo = ativo ? "bg-verde" : recado ? "bg-amarelo-claro" : "";
                const texto =
                  ativo || ehHoje || recado ? "text-tinta" : futuro ? "text-tinta-suave/75" : "text-tinta-suave";

                return (
                  <td key={j} className="p-0">
                    <div
                      title={recado}
                      className={`relative mx-auto flex aspect-square max-w-11 flex-col items-center justify-center rounded-[9px] text-[0.875rem] leading-none ${borda} ${fundo} ${texto} ${
                        ehHoje ? "font-extrabold" : "font-semibold"
                      }`}
                    >
                      <span>{dia}</span>
                      {ativo && <Icone nome="check" className="mt-0.5 size-3 text-papel stroke-[3.5]" />}
                      {recado && (
                        <span className="absolute -top-1 -right-1 size-2.5 rounded-full border-2 border-tinta bg-amarelo" />
                      )}
                      <span className="sr-only">
                        {ehHoje ? ", hoje" : ""}
                        {ativo ? ", dia de estudo" : ""}
                        {recado ? `, ${recado}` : ""}
                      </span>
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>

      <ul aria-hidden="true" className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[0.8125rem] text-tinta-suave">
        <li className="flex items-center gap-1.5">
          <span className="grid size-4 place-items-center rounded-sm border-2 border-tinta bg-verde">
            <Icone nome="check" className="size-2.5 text-papel stroke-4" />
          </span>
          Dia de estudo
        </li>
        <li className="flex items-center gap-1.5">
          <span className="size-4 rounded-sm border-3 border-vermelho" />
          Hoje
        </li>
        {recados.length > 0 && (
          <li className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full border-2 border-tinta bg-amarelo" />
            Destaque
          </li>
        )}
      </ul>

      {recados.length > 0 && (
        <ul className="mt-3 space-y-1.5 border-t-2 border-tinta/10 pt-3 text-[0.875rem]">
          {recados.map(([dia, texto]) => (
            <li key={dia} className="flex gap-2">
              <span className="shrink-0 font-mono font-semibold">
                {dia.slice(8)}/{dia.slice(5, 7)}
              </span>
              <span className="text-tinta-suave">{texto}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
