import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Icone } from "@/components/plataforma/Icones";
import { EstadoVazio, Esqueleto, Etiqueta, FUNDO_FORTE, TEXTO_NO_FORTE } from "@/components/plataforma/ui";
import { buscarNoCurso, normalizarLetras } from "@/plataforma/consultas/busca";
import { exigirAluno } from "@/plataforma/dal";
import { estatisticasDoAluno } from "@/plataforma/estatisticas";

export const metadata: Metadata = { title: "Busca" };

const SUGESTOES = ["leaderstats", "checkpoint", "Game Pass", "DataStore", "animação", "celular"];

export default function PaginaBusca({ searchParams }: PageProps<"/painel/busca">) {
  return (
    <Suspense
      fallback={
        <div className="tijolo p-6">
          <Esqueleto linhas={6} />
        </div>
      }
    >
      <Conteudo searchParams={searchParams} />
    </Suspense>
  );
}

async function Conteudo({ searchParams }: { searchParams: PageProps<"/painel/busca">["searchParams"] }) {
  const aluno = await exigirAluno();
  const { q } = await searchParams;
  const termo = typeof q === "string" ? q.trim().slice(0, 80) : "";
  const grupos = buscarNoCurso(termo);
  const total = grupos.reduce((soma, g) => soma + g.aulas.length, 0);
  const e = estatisticasDoAluno(aluno.id);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="titulo-secao text-[2rem] sm:text-[2.5rem]">{termo ? `Resultados para “${termo}”` : "Buscar no curso"}</h1>
        <form action="/painel/busca" role="search" className="mt-4 flex max-w-2xl gap-3">
          <label htmlFor="busca-pagina" className="sr-only">
            Buscar aulas e tarefas
          </label>
          <input
            id="busca-pagina"
            name="q"
            type="search"
            defaultValue={termo}
            placeholder="Ex.: checkpoint, Game Pass, animação…"
            className="min-w-0 flex-1 rounded-[10px] border-3 border-tinta bg-papel px-3.5 py-2.5 text-[1rem]"
          />
          <button type="submit" className="botao botao-pequeno">
            <Icone nome="busca" className="size-5" />
            Buscar
          </button>
        </form>
        {termo && (
          <p className="mt-3 text-tinta-suave" aria-live="polite">
            {total === 0 ? "Nada encontrado." : `${total} ${total === 1 ? "aula encontrada" : "aulas encontradas"}.`}
          </p>
        )}
      </header>

      {!termo || termo.length < 2 ? (
        <section className="tijolo p-5 sm:p-6">
          <p className="titulo-bloco text-lg">Experimente buscar</p>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {SUGESTOES.map((sugestao) => (
              <Link
                key={sugestao}
                href={`/painel/busca?q=${encodeURIComponent(sugestao)}`}
                className="rounded-full border-3 border-tinta bg-papel px-3.5 py-1.5 font-semibold hover:bg-amarelo-claro"
              >
                {sugestao}
              </Link>
            ))}
          </div>
        </section>
      ) : total === 0 ? (
        <EstadoVazio
          titulo="Não achamos nada com esse termo"
          texto="Tente uma palavra mais curta ou um sinônimo. Se for uma dúvida, o professor pode ajudar."
          acao={
            <Link href="/painel/ajuda" className="botao botao-pequeno">
              Pedir ajuda
            </Link>
          }
        />
      ) : (
        <div className="space-y-6">
          {grupos.map((grupo) => (
            <section key={grupo.numero} aria-labelledby={`grupo-${grupo.numero}`} className="tijolo overflow-hidden">
              <div className="flex items-center gap-3 border-b-3 border-tinta px-5 py-3.5">
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-[8px] border-3 border-tinta font-mono text-[0.95rem] font-bold ${FUNDO_FORTE[grupo.cor]} ${TEXTO_NO_FORTE[grupo.cor]}`}
                >
                  {String(grupo.numero).padStart(2, "0")}
                </span>
                <h2 id={`grupo-${grupo.numero}`} className="titulo-bloco text-[1.1rem]">
                  {grupo.titulo}
                </h2>
              </div>
              <ul className="divide-y-2 divide-chao-2">
                {grupo.aulas.map((aula) => (
                  <li key={aula.id}>
                    <Link href={`/painel/aulas/${aula.id}`} className="block px-5 py-4 hover:bg-chao/60">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="titulo-bloco text-[1.05rem]">
                          <Destaque texto={aula.titulo} termo={termo} />
                        </span>
                        {e.progressoPorAula[aula.id]?.concluida && <Etiqueta cor="verde">concluída</Etiqueta>}
                      </span>
                      <span className="mt-1 block text-[0.95rem] text-tinta-suave">
                        {aula.onde !== "título" && <span className="font-semibold">Em {aula.onde}: </span>}
                        <Destaque texto={aula.trecho} termo={termo} />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

/** Marca o termo no texto, sem diferenciar acentos nem maiúsculas. */
function Destaque({ texto, termo }: { texto: string; termo: string }) {
  const alvo = normalizarLetras(termo);
  const base = normalizarLetras(texto);
  const partes: React.ReactNode[] = [];
  let inicio = 0;
  let achado = alvo ? base.indexOf(alvo) : -1;
  while (achado !== -1) {
    if (achado > inicio) partes.push(texto.slice(inicio, achado));
    partes.push(
      <mark key={achado} className="rounded-[3px] bg-amarelo px-0.5 text-tinta">
        {texto.slice(achado, achado + alvo.length)}
      </mark>,
    );
    inicio = achado + alvo.length;
    achado = base.indexOf(alvo, inicio);
  }
  if (inicio < texto.length) partes.push(texto.slice(inicio));
  return <>{partes}</>;
}
