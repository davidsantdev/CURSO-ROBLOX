import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { formatarMinutos, plural } from "@/components/plataforma/formatar";
import { Icone } from "@/components/plataforma/Icones";
import { BarraProgresso, Cartao, Esqueleto, FUNDO_FORTE, GraficoBarras, TEXTO_NO_FORTE, TituloPagina } from "@/components/plataforma/ui";
import { minutosPorDia } from "@/plataforma/consultas/progresso";
import { exigirAluno } from "@/plataforma/dal";
import { estatisticasDoAluno, type Estatisticas } from "@/plataforma/estatisticas";
import { NIVEIS, XP } from "@/plataforma/regras";
import { inicioDaSemana, somarDias } from "@/plataforma/tempo";

export const metadata: Metadata = { title: "Desempenho" };

const SEMANAS_NO_MAPA = 12;
const SEMANAS_NO_GRAFICO = 8;

export default function PaginaDesempenho() {
  return (
    <div className="space-y-6">
      <TituloPagina titulo="Desempenho" subtitulo="Seu jeito de estudar em números: o que já foi, o ritmo e o que vem pela frente." />
      <Suspense
        fallback={
          <div className="tijolo p-6">
            <Esqueleto linhas={10} />
          </div>
        }
      >
        <Conteudo />
      </Suspense>
    </div>
  );
}

async function Conteudo() {
  const aluno = await exigirAluno();
  const e = estatisticasDoAluno(aluno.id);
  const inicioMapa = somarDias(inicioDaSemana(e.hoje), -7 * (SEMANAS_NO_MAPA - 1));
  const minutos = minutosPorDia(aluno.id, inicioMapa);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-12">
        <CartaoNivel e={e} />
        <CartaoRitmo e={e} />
      </div>
      <CartaoConstancia e={e} minutos={minutos} inicioMapa={inicioMapa} />
      <div className="grid items-start gap-6 xl:grid-cols-2">
        <CartaoModulos e={e} />
        <CartaoQuizzes e={e} />
      </div>
    </div>
  );
}

function CartaoNivel({ e }: { e: Estatisticas }) {
  const acertos = e.modulos.reduce((soma, m) => soma + (m.melhorQuiz?.acertos ?? 0), 0);
  const fontes = [
    { rotulo: "Aulas concluídas", conta: `${e.aulas.concluidas} × ${XP.aula}`, xp: e.aulas.concluidas * XP.aula },
    { rotulo: "Tarefas feitas", conta: `${e.tarefas.feitas} × ${XP.tarefa}`, xp: e.tarefas.feitas * XP.tarefa },
    { rotulo: "Acertos nos quizzes", conta: `${acertos} × ${XP.acertoQuiz}`, xp: acertos * XP.acertoQuiz },
    { rotulo: "Dias de estudo", conta: `${e.diasAtivos.length} × ${XP.diaAtivo}`, xp: e.diasAtivos.length * XP.diaAtivo },
  ];
  const { atual, proximo, progresso } = e.nivel;

  return (
    <Cartao titulo="Nível e XP" className="xl:col-span-7">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[0.95rem] font-semibold text-tinta-suave">Nível {atual.numero}</p>
          <p className="titulo-secao text-[2rem]">{atual.nome}</p>
        </div>
        <p className="titulo-display text-[2.2rem]">
          {e.xp.toLocaleString("pt-BR")} <span className="text-[1.1rem]">XP</span>
        </p>
      </div>
      <div className="mt-3">
        <BarraProgresso valor={progresso} cor="amarelo" rotulo="XP até o próximo nível" tamanho="grossa" />
        <p className="mt-1.5 text-[0.92rem] text-tinta-suave">
          {proximo
            ? `Faltam ${(proximo.xpMinimo - e.xp).toLocaleString("pt-BR")} XP para ${proximo.nome}.`
            : "Você chegou ao topo: Lenda do Studio!"}
        </p>
      </div>

      {/* A escada dos níveis: cada degrau é um tijolo, mais alto que o anterior */}
      <ol className="mt-6 flex items-end gap-1.5 sm:gap-2" aria-label="Os 6 níveis">
        {NIVEIS.map((nivel, i) => {
          const alcancado = e.xp >= nivel.xpMinimo;
          const esteNivel = nivel.numero === atual.numero;
          return (
            <li key={nivel.numero} className="flex-1">
              <div
                className={`flex flex-col justify-end rounded-t-[8px] border-3 border-b-0 border-tinta px-1.5 pb-1.5 text-center ${
                  esteNivel ? "bg-amarelo" : alcancado ? "bg-verde-claro" : "bg-chao"
                }`}
                style={{ height: `${2.6 + i * 0.85}rem` }}
              >
                <span className="font-mono text-[0.85rem] font-bold">{nivel.numero}</span>
              </div>
              <p
                className={`mt-1.5 min-h-[2.6em] text-center text-[0.72rem] leading-tight sm:text-[0.8rem] ${esteNivel ? "font-bold" : "text-tinta-suave"}`}
              >
                {nivel.nome}
                <span className="sr-only">
                  {esteNivel ? " (seu nível)" : alcancado ? " (alcançado)" : ` (a partir de ${nivel.xpMinimo} XP)`}
                </span>
              </p>
            </li>
          );
        })}
      </ol>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-left text-[0.95rem]">
          <caption className="titulo-bloco mb-2 text-left">De onde vem o seu XP</caption>
          <tbody className="divide-y-2 divide-chao-2">
            {fontes.map((fonte) => (
              <tr key={fonte.rotulo}>
                <th scope="row" className="py-2 font-medium">
                  {fonte.rotulo}
                </th>
                <td className="py-2 text-tinta-suave">{fonte.conta}</td>
                <td className="py-2 text-right font-bold">{fonte.xp.toLocaleString("pt-BR")} XP</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Cartao>
  );
}

function CartaoRitmo({ e }: { e: Estatisticas }) {
  const { aulasPorSemana, semanasParaTerminar } = e.ritmo;
  const piorQuiz = e.modulos
    .filter((m) => m.melhorQuiz && m.melhorQuiz.acertos < m.melhorQuiz.total)
    .sort((a, b) => (a.melhorQuiz!.acertos / a.melhorQuiz!.total) - (b.melhorQuiz!.acertos / b.melhorQuiz!.total))[0];
  const terminou = e.aulas.aulasRestantes === 0;

  return (
    <Cartao titulo="Ritmo e previsão" cor="estudio" className="xl:col-span-5">
      <p className="titulo-display text-[3rem] text-amarelo">{aulasPorSemana.toLocaleString("pt-BR")}</p>
      <p className="text-papel/85">aulas por semana, em média, nas últimas 4 semanas</p>
      <p className="mt-5 rounded-[10px] border-2 border-estudio-3 p-4">
        {terminou
          ? "Você terminou a trilha inteira. Que jornada!"
          : semanasParaTerminar === null
            ? "Conclua algumas aulas e a previsão de quando você termina aparece aqui."
            : semanasParaTerminar <= 1
              ? "Nesse ritmo, você termina a trilha em cerca de 1 semana!"
              : `Nesse ritmo, você termina a trilha em cerca de ${semanasParaTerminar} semanas.`}
      </p>

      <h3 className="titulo-bloco mt-6 text-lg">Dicas para você</h3>
      <ul className="mt-2 space-y-2.5 text-[0.97rem]">
        {e.continuar && (
          <li className="flex gap-2.5">
            <Icone nome="seta" className="mt-0.5 size-5 shrink-0 text-amarelo" />
            <span>
              Próximo passo:{" "}
              <Link href={`/painel/aulas/${e.continuar.aula.id}`} className="font-semibold underline underline-offset-4">
                {e.continuar.aula.titulo}
              </Link>
            </span>
          </li>
        )}
        {piorQuiz && (
          <li className="flex gap-2.5">
            <Icone nome="cerebro" className="mt-0.5 size-5 shrink-0 text-amarelo" />
            <span>
              Vale revisar o módulo {piorQuiz.modulo.numero} e refazer o{" "}
              <Link href={`/painel/quiz/${piorQuiz.modulo.id}`} className="font-semibold underline underline-offset-4">
                quiz
              </Link>
              .
            </span>
          </li>
        )}
        {e.tarefas.pendentes.length > 0 && (
          <li className="flex gap-2.5">
            <Icone nome="tarefas" className="mt-0.5 size-5 shrink-0 text-amarelo" />
            <span>
              {plural(e.tarefas.pendentes.length, "tarefa esperando", "tarefas esperando")} você.{" "}
              <Link href="/painel/tarefas" className="font-semibold underline underline-offset-4">
                Ver tarefas
              </Link>
            </span>
          </li>
        )}
        <li className="flex gap-2.5">
          <Icone nome="fogo" className="mt-0.5 size-5 shrink-0 text-amarelo" />
          <span>Estudar um pouco todo dia rende mais do que muito de uma vez.</span>
        </li>
      </ul>
    </Cartao>
  );
}

function CartaoConstancia({ e, minutos, inicioMapa }: { e: Estatisticas; minutos: Map<string, number>; inicioMapa: string }) {
  const ativos = new Set(e.diasAtivos);
  const semanas = Array.from({ length: SEMANAS_NO_MAPA }, (_, s) =>
    Array.from({ length: 7 }, (_, d) => somarDias(inicioMapa, s * 7 + d)),
  );
  const diasNoMapa = semanas.flat().filter((dia) => dia <= e.hoje && ativos.has(dia)).length;

  const inicioUltimas = somarDias(inicioDaSemana(e.hoje), -7 * (SEMANAS_NO_GRAFICO - 1));
  const porSemana = Array.from({ length: SEMANAS_NO_GRAFICO }, (_, s) => {
    const inicio = somarDias(inicioUltimas, s * 7);
    let total = 0;
    for (let d = 0; d < 7; d++) total += minutos.get(somarDias(inicio, d)) ?? 0;
    const [, mes, dia] = inicio.split("-");
    return { rotulo: `${dia}/${mes}`, valor: total, destaque: s === SEMANAS_NO_GRAFICO - 1, dica: formatarMinutos(total) };
  });

  const tom = (dia: string) => {
    if (dia > e.hoje) return "bg-transparent border-chao-2 border-dashed";
    if (!ativos.has(dia)) return "bg-chao";
    const m = minutos.get(dia) ?? 0;
    return m >= 40 ? "bg-verde" : m >= 15 ? "bg-verde/60" : "bg-verde-claro";
  };

  return (
    <Cartao titulo="Constância">
      <div className="grid gap-8 lg:grid-cols-[auto_minmax(0,1fr)]">
        <div>
          <div className="flex flex-wrap gap-6">
            <div>
              <p className="titulo-display text-[2.4rem]">{e.sequencia.atual}</p>
              <p className="text-[0.92rem] text-tinta-suave">dias seguidos agora</p>
            </div>
            <div>
              <p className="titulo-display text-[2.4rem]">{e.sequencia.maior}</p>
              <p className="text-[0.92rem] text-tinta-suave">seu recorde</p>
            </div>
            <div>
              <p className="titulo-display text-[2.4rem]">{diasNoMapa}</p>
              <p className="text-[0.92rem] text-tinta-suave">dias de estudo em 12 semanas</p>
            </div>
          </div>

          <div className="mt-5 overflow-x-auto pb-1" role="img" aria-label={`Mapa de dias de estudo das últimas 12 semanas: ${diasNoMapa} dias com estudo.`}>
            <div className="flex gap-1">
              <div className="mr-1 grid grid-rows-7 gap-1 text-[0.7rem] text-tinta-suave" aria-hidden="true">
                {["D", "S", "T", "Q", "Q", "S", "S"].map((letra, i) => (
                  <span key={i} className="grid h-4 place-items-center sm:h-5">
                    {letra}
                  </span>
                ))}
              </div>
              {semanas.map((semana) => (
                <div key={semana[0]} className="grid grid-rows-7 gap-1">
                  {semana.map((dia) => (
                    <span
                      key={dia}
                      title={`${dia.split("-").reverse().join("/")}${minutos.get(dia) ? `: ${minutos.get(dia)} min` : ""}`}
                      className={`size-4 rounded-[4px] border-2 sm:size-5 ${dia === e.hoje ? "border-vermelho" : "border-tinta/15"} ${tom(dia)}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
          <p className="mt-2 flex flex-wrap items-center gap-2 text-[0.8rem] text-tinta-suave" aria-hidden="true">
            Menos
            <span className="size-3.5 rounded-[3px] border-2 border-tinta/15 bg-chao" />
            <span className="size-3.5 rounded-[3px] border-2 border-tinta/15 bg-verde-claro" />
            <span className="size-3.5 rounded-[3px] border-2 border-tinta/15 bg-verde/60" />
            <span className="size-3.5 rounded-[3px] border-2 border-tinta/15 bg-verde" />
            Mais
          </p>
        </div>

        <div className="min-w-0">
          <h3 className="titulo-bloco text-lg">Minutos por semana</h3>
          <div className="mt-3">
            <GraficoBarras dados={porSemana} unidade="min" />
          </div>
        </div>
      </div>
    </Cartao>
  );
}

function CartaoModulos({ e }: { e: Estatisticas }) {
  return (
    <Cartao titulo="Progresso por módulo">
      <ul className="space-y-3.5">
        {e.modulos.map(({ modulo, concluidas, total, percentual, estado }) => (
          <li key={modulo.id} className="flex items-center gap-3">
            <span
              className={`grid size-9 shrink-0 place-items-center rounded-[8px] border-3 border-tinta font-mono text-[0.85rem] font-bold ${FUNDO_FORTE[modulo.cor]} ${TEXTO_NO_FORTE[modulo.cor]}`}
            >
              {String(modulo.numero).padStart(2, "0")}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2 text-[0.95rem]">
                <p className="truncate font-semibold">{modulo.titulo}</p>
                <p className="shrink-0 text-[0.85rem] text-tinta-suave">
                  {estado === "concluido" ? "concluído" : `${concluidas}/${total}`}
                </p>
              </div>
              <div className="mt-1">
                <BarraProgresso valor={percentual / 100} cor={modulo.cor} rotulo={`Módulo ${modulo.numero}`} tamanho="fina" />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Cartao>
  );
}

function CartaoQuizzes({ e }: { e: Estatisticas }) {
  const feitos = e.modulos.filter((m) => m.melhorQuiz);
  return (
    <Cartao titulo="Quizzes">
      <div className="flex flex-wrap gap-6">
        <div>
          <p className="titulo-display text-[2.4rem]">
            {e.quiz.feitos}
            <span className="text-[1.1rem] text-tinta-suave"> de {e.quiz.total}</span>
          </p>
          <p className="text-[0.92rem] text-tinta-suave">quizzes feitos</p>
        </div>
        <div>
          <p className="titulo-display text-[2.4rem]">{e.quiz.media === null ? "–" : `${Math.round(e.quiz.media * 100)}%`}</p>
          <p className="text-[0.92rem] text-tinta-suave">média de acertos</p>
        </div>
      </div>
      {feitos.length === 0 ? (
        <p className="mt-5 text-tinta-suave">
          Cada módulo termina com um quiz rápido. Faça o primeiro e sua nota aparece aqui.
        </p>
      ) : (
        <div className="mt-5">
          <GraficoBarras
            dados={e.modulos.map((m) => ({
              rotulo: `M${m.modulo.numero}`,
              valor: m.melhorQuiz ? Math.round((m.melhorQuiz.acertos / m.melhorQuiz.total) * 100) : 0,
              destaque: m.melhorQuiz ? m.melhorQuiz.acertos === m.melhorQuiz.total : false,
              dica: m.melhorQuiz ? `${m.melhorQuiz.acertos} de ${m.melhorQuiz.total}` : "não feito",
            }))}
            unidade="%"
          />
          <p className="mt-2 text-[0.85rem] text-tinta-suave">Melhor nota de cada módulo. Em amarelo, as notas máximas.</p>
        </div>
      )}
    </Cartao>
  );
}
