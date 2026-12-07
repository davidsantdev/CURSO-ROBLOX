import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { FormTarefa } from "@/components/plataforma/aulas/FormTarefa";
import { dataCurta } from "@/components/plataforma/formatar";
import { Icone } from "@/components/plataforma/Icones";
import { EstadoVazio, Esqueleto, Etiqueta, FUNDO_FORTE, TEXTO_NO_FORTE, TituloPagina } from "@/components/plataforma/ui";
import { curso } from "@/curso";
import { tarefasDoAluno } from "@/plataforma/consultas/aulas";
import { exigirAluno } from "@/plataforma/dal";
import { estatisticasDoAluno } from "@/plataforma/estatisticas";

export const metadata: Metadata = { title: "Tarefas" };

type Filtro = "pendentes" | "feitas" | "todas";

export default function PaginaTarefas({ searchParams }: PageProps<"/painel/tarefas">) {
  return (
    <div className="space-y-6">
      <TituloPagina titulo="Tarefas" subtitulo="Cada aula tem uma tarefa prática. É fazendo que o seu jogo sai do papel." />
      <Suspense
        fallback={
          <div className="tijolo p-6">
            <Esqueleto linhas={8} />
          </div>
        }
      >
        <Conteudo searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Conteudo({ searchParams }: { searchParams: PageProps<"/painel/tarefas">["searchParams"] }) {
  const aluno = await exigirAluno();
  const { filtro: pedido } = await searchParams;
  const filtro: Filtro = pedido === "feitas" || pedido === "todas" ? pedido : "pendentes";
  const e = estatisticasDoAluno(aluno.id);
  const feitas = tarefasDoAluno(aluno.id);
  const total = e.tarefas.total;

  const abas: { valor: Filtro; rotulo: string; quantidade: number }[] = [
    { valor: "pendentes", rotulo: "Para fazer", quantidade: total - feitas.size },
    { valor: "feitas", rotulo: "Feitas", quantidade: feitas.size },
    { valor: "todas", rotulo: "Todas", quantidade: total },
  ];

  const grupos = curso
    .map((modulo) => ({
      modulo,
      aulas: modulo.aulas.filter((aula) => {
        const feita = feitas.has(aula.id);
        return filtro === "todas" || (filtro === "feitas" ? feita : !feita);
      }),
    }))
    .filter((grupo) => grupo.aulas.length > 0);

  return (
    <div className="space-y-6">
      <section aria-label="Resumo" className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <div className="tijolo flex items-center gap-4 p-5">
          <span className="grid size-14 shrink-0 place-items-center rounded-[12px] border-3 border-tinta bg-amarelo">
            <Icone nome="tarefas" className="size-7" />
          </span>
          <div>
            <p className="titulo-display text-[2.2rem]">
              {feitas.size} <span className="text-[1.1rem] text-tinta-suave">de {total}</span>
            </p>
            <p className="text-tinta-suave">tarefas feitas</p>
          </div>
        </div>
        <div className="tijolo bg-amarelo-claro p-5">
          <p className="titulo-bloco text-lg">Para fazer agora</p>
          {e.tarefas.pendentes.length === 0 ? (
            <p className="mt-1 text-tinta-suave">
              {e.aulas.concluidas === 0
                ? "Conclua a primeira aula e a tarefa dela aparece aqui."
                : "Nenhuma tarefa atrasada. Você está em dia!"}
            </p>
          ) : (
            <ul className="mt-2 space-y-1.5">
              {e.tarefas.pendentes.slice(0, 3).map((aula) => (
                <li key={aula.id}>
                  <Link href={`/painel/aulas/${aula.id}#tarefa`} className="font-semibold underline underline-offset-4">
                    {aula.tarefa.titulo}
                  </Link>{" "}
                  <span className="text-[0.9rem] text-tinta-suave">· {aula.titulo}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <nav aria-label="Filtrar tarefas" className="flex flex-wrap gap-2.5">
        {abas.map((aba) => (
          <Link
            key={aba.valor}
            href={aba.valor === "pendentes" ? "/painel/tarefas" : `/painel/tarefas?filtro=${aba.valor}`}
            aria-current={filtro === aba.valor ? "page" : undefined}
            className={`rounded-[10px] border-3 border-tinta px-4 py-2 font-semibold ${
              filtro === aba.valor ? "bg-tinta text-papel" : "bg-papel hover:bg-amarelo-claro"
            }`}
          >
            {aba.rotulo} <span className="opacity-75">({aba.quantidade})</span>
          </Link>
        ))}
      </nav>

      {grupos.length === 0 ? (
        <EstadoVazio
          titulo={filtro === "feitas" ? "Nenhuma tarefa feita ainda" : "Todas as tarefas feitas!"}
          texto={filtro === "feitas" ? "Faça a tarefa da primeira aula e ela aparece aqui." : "Você completou todas as tarefas do curso."}
        />
      ) : (
        <div className="space-y-6">
          {grupos.map(({ modulo, aulas }) => (
            <section key={modulo.id} aria-labelledby={`tarefas-${modulo.id}`} className="tijolo overflow-hidden">
              <div className="flex items-center gap-3 border-b-3 border-tinta px-5 py-3.5">
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-[8px] border-3 border-tinta font-mono text-[0.95rem] font-bold ${FUNDO_FORTE[modulo.cor]} ${TEXTO_NO_FORTE[modulo.cor]}`}
                >
                  {String(modulo.numero).padStart(2, "0")}
                </span>
                <h2 id={`tarefas-${modulo.id}`} className="titulo-bloco min-w-0 flex-1 text-[1.1rem]">
                  {modulo.titulo}
                </h2>
                <span className="text-[0.88rem] text-tinta-suave">
                  {modulo.aulas.filter((a) => feitas.has(a.id)).length} de {modulo.aulas.length}
                </span>
              </div>
              <ul className="divide-y-2 divide-chao-2">
                {aulas.map((aula) => {
                  const feita = feitas.get(aula.id);
                  const aulaConcluida = e.progressoPorAula[aula.id]?.concluida ?? false;
                  return (
                    <li key={aula.id} className="grid gap-3 px-5 py-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
                      <div className="min-w-0">
                        <p className="titulo-bloco text-[1.05rem]">{aula.tarefa.titulo}</p>
                        <p className="mt-1 text-[0.97rem] text-tinta-suave">{aula.tarefa.texto}</p>
                        <p className="mt-2 flex flex-wrap items-center gap-2 text-[0.88rem]">
                          <Link href={`/painel/aulas/${aula.id}#tarefa`} className="font-semibold underline underline-offset-4">
                            Aula: {aula.titulo}
                          </Link>
                          {!aulaConcluida && !feita && <Etiqueta>aula ainda não concluída</Etiqueta>}
                          {aula.tarefa.pedeLink && !feita && <Etiqueta cor="azul">pede um link</Etiqueta>}
                        </p>
                      </div>
                      <div className="lg:text-right">
                        <FormTarefa
                          aulaId={aula.id}
                          feita={Boolean(feita)}
                          feitaEm={feita ? dataCurta(feita.feitaEm) : null}
                          link={feita?.link ?? null}
                          comentario={feita?.comentario ?? null}
                          pedeLink={aula.tarefa.pedeLink ?? false}
                          compacto
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
