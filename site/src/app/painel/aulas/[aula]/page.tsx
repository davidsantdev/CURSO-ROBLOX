import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { IconeCheck } from "@/components/Icones";
import { Anotacoes } from "@/components/plataforma/aulas/Anotacoes";
import { FormTarefa } from "@/components/plataforma/aulas/FormTarefa";
import { RegistrarEstudo } from "@/components/plataforma/aulas/RegistrarEstudo";
import { dataCurta } from "@/components/plataforma/formatar";
import { Icone } from "@/components/plataforma/Icones";
import { Cartao, CopiarTexto, Esqueleto, Etiqueta, FUNDO_FORTE, TEXTO_NO_FORTE } from "@/components/plataforma/ui";
import { projetos } from "@/conteudo";
import { aulaAnterior, aulaPorId, aulaSeguinte, trilha, type AulaNaTrilha } from "@/curso";
import { concluirAulaAcao, concluirEIrParaProxima } from "@/plataforma/acoes/aulas";
import { tarefaDaAula, tentativasDoQuiz } from "@/plataforma/consultas/aulas";
import { exigirAluno } from "@/plataforma/dal";
import { estatisticasDoAluno } from "@/plataforma/estatisticas";
import { lerAnotacao } from "@/plataforma/registros";

export function generateStaticParams() {
  return trilha.map((aula) => ({ aula: aula.id }));
}

export async function generateMetadata({ params }: PageProps<"/painel/aulas/[aula]">): Promise<Metadata> {
  const { aula } = await params;
  return { title: aulaPorId(aula)?.titulo ?? "Aula" };
}

export default function PaginaAula({ params }: PageProps<"/painel/aulas/[aula]">) {
  return (
    <Suspense
      fallback={
        <div className="tijolo p-6">
          <Esqueleto linhas={12} />
        </div>
      }
    >
      <Conteudo params={params} />
    </Suspense>
  );
}

async function Conteudo({ params }: { params: PageProps<"/painel/aulas/[aula]">["params"] }) {
  const { aula: id } = await params;
  const aula = aulaPorId(id);
  if (!aula) notFound();

  const aluno = await exigirAluno();
  const e = estatisticasDoAluno(aluno.id);
  const concluida = e.progressoPorAula[aula.id]?.concluida ?? false;
  const tarefa = tarefaDaAula(aluno.id, aula.id);
  const anotacao = lerAnotacao(aluno.id, aula.id);
  const quiz = tentativasDoQuiz(aluno.id, aula.modulo.id);
  const anterior = aulaAnterior(aula.id);
  const seguinte = aulaSeguinte(aula.id);
  const ultimaDoModulo = aula.posicaoNoModulo === aula.modulo.aulas.length;
  const projeto = aula.modulo.projeto ? projetos.find((p) => p.id === aula.modulo.projeto) : undefined;

  return (
    <article className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_21rem]">
      <RegistrarEstudo aulaId={aula.id} />

      <div className="min-w-0 space-y-6">
        <header>
          <nav aria-label="Você está em" className="text-[0.92rem] text-tinta-suave">
            <Link href="/painel/trilha" className="underline underline-offset-4 hover:text-tinta">
              Trilha
            </Link>{" "}
            /{" "}
            <Link href={`/painel/trilha#${aula.modulo.id}`} className="underline underline-offset-4 hover:text-tinta">
              Módulo {aula.modulo.numero}: {aula.modulo.titulo}
            </Link>
          </nav>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Etiqueta cor={aula.modulo.cor}>
              Aula {aula.posicaoNoModulo} de {aula.modulo.aulas.length}
            </Etiqueta>
            <Etiqueta>{aula.minutos} min</Etiqueta>
            {projeto && <Etiqueta cor="tinta">Projeto: {projeto.nome}</Etiqueta>}
            {concluida && <Etiqueta cor="verde">Concluída</Etiqueta>}
          </div>
          <h1 className="titulo-secao mt-3 text-[2rem] sm:text-[2.5rem]">{aula.titulo}</h1>
          <p className="mt-2 max-w-3xl text-[1.06rem] text-tinta-suave">{aula.resumo}</p>
        </header>

        <Video aula={aula} />

        <Cartao titulo="Nesta aula você vai">
          <ul className="space-y-2.5">
            {aula.objetivos.map((objetivo) => (
              <li key={objetivo} className="flex gap-3">
                <IconeCheck className="mt-0.5 size-6 shrink-0" />
                {objetivo}
              </li>
            ))}
          </ul>
        </Cartao>

        {aula.pedidoIA && (
          <section aria-labelledby="pedido-titulo" className="rounded-[14px] border-3 border-tinta bg-estudio p-5 text-papel shadow-[6px_6px_0_var(--color-tinta)] sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 id="pedido-titulo" className="titulo-bloco flex items-center gap-2 text-xl">
                <Icone nome="cerebro" className="size-6 text-amarelo" />
                Pedido para a IA
              </h2>
              <CopiarTexto texto={aula.pedidoIA} rotulo="Copiar pedido" />
            </div>
            <p className="mt-4 rounded-[10px] border-2 border-estudio-3 bg-estudio-2 px-4 py-3.5 font-mono text-[0.95rem] leading-relaxed whitespace-pre-line">
              {aula.pedidoIA}
            </p>
            <p className="mt-3 text-[0.9rem] text-papel/75">
              Cole na IA (Assistente do Studio, Claude ou ChatGPT), leia a resposta com calma e ajuste o que precisar.
            </p>
          </section>
        )}

        <section id="tarefa" aria-labelledby="tarefa-titulo" className="tijolo scroll-mt-6 bg-amarelo-claro p-5 sm:p-6">
          <p className="flex items-center gap-2 text-[0.9rem] font-bold text-tinta-suave">
            <Icone nome="tarefas" className="size-5" />
            Tarefa da aula
          </p>
          <h2 id="tarefa-titulo" className="titulo-bloco mt-1.5 text-[1.3rem]">
            {aula.tarefa.titulo}
          </h2>
          <p className="mt-2 mb-5 max-w-3xl">{aula.tarefa.texto}</p>
          <FormTarefa
            aulaId={aula.id}
            feita={tarefa !== null}
            feitaEm={tarefa ? dataCurta(tarefa.feitaEm) : null}
            link={tarefa?.link ?? null}
            comentario={tarefa?.comentario ?? null}
            pedeLink={aula.tarefa.pedeLink ?? false}
          />
        </section>

        <Cartao titulo="Suas anotações">
          <Anotacoes aulaId={aula.id} inicial={anotacao} />
        </Cartao>

        <section aria-label="Concluir a aula" className="tijolo flex flex-col gap-4 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="titulo-bloco text-lg">{concluida ? "Aula concluída. Mandou bem!" : "Terminou a aula?"}</p>
            <p className="text-[0.95rem] text-tinta-suave">
              {concluida ? "Ela já conta na sua trilha e no seu XP." : "Marque como concluída para avançar na trilha."}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {!concluida && (
              <form action={concluirEIrParaProxima}>
                <input type="hidden" name="aula" value={aula.id} />
                <button type="submit" className="botao">
                  {ultimaDoModulo ? "Concluir e fazer o quiz" : "Concluir e ir para a próxima"}
                  <Icone nome="seta" className="size-5" />
                </button>
              </form>
            )}
            <form action={concluirAulaAcao}>
              <input type="hidden" name="aula" value={aula.id} />
              <input type="hidden" name="concluida" value={concluida ? "nao" : "sim"} />
              <button type="submit" className={`botao botao-claro ${concluida ? "botao-pequeno" : ""}`}>
                {concluida ? "Desmarcar conclusão" : "Só concluir"}
              </button>
            </form>
          </div>
        </section>

        <nav aria-label="Outras aulas" className="flex flex-wrap justify-between gap-3">
          {anterior ? (
            <Link href={`/painel/aulas/${anterior.id}`} className="botao botao-claro botao-pequeno max-w-full">
              <span className="truncate">← {anterior.titulo}</span>
            </Link>
          ) : (
            <span />
          )}
          {seguinte && (
            <Link href={`/painel/aulas/${seguinte.id}`} className="botao botao-claro botao-pequeno max-w-full">
              <span className="truncate">{seguinte.titulo} →</span>
            </Link>
          )}
        </nav>
      </div>

      <aside className="space-y-6 xl:sticky xl:top-4 xl:self-start">
        <Cartao titulo={`Módulo ${aula.modulo.numero}`}>
          <p className="-mt-2 mb-4 text-[0.95rem] text-tinta-suave">{aula.modulo.titulo}</p>
          <ol className="space-y-2">
            {aula.modulo.aulas.map((outra, i) => {
              const feita = e.progressoPorAula[outra.id]?.concluida ?? false;
              const esta = outra.id === aula.id;
              return (
                <li key={outra.id}>
                  <Link
                    href={`/painel/aulas/${outra.id}`}
                    aria-current={esta ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-[10px] border-2 px-3 py-2.5 ${esta ? "border-tinta bg-amarelo-claro" : "border-chao-2 hover:border-tinta"}`}
                  >
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-[8px] border-2 border-tinta text-[0.85rem] font-bold ${feita ? `${FUNDO_FORTE[aula.modulo.cor]} ${TEXTO_NO_FORTE[aula.modulo.cor]}` : "bg-papel"}`}
                    >
                      {feita ? <Icone nome="check" className="size-4" /> : i + 1}
                    </span>
                    <span className="min-w-0 text-[0.95rem] leading-snug font-semibold">
                      {outra.titulo}
                      {feita && <span className="sr-only"> (concluída)</span>}
                    </span>
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href={`/painel/quiz/${aula.modulo.id}`}
                className="flex items-center gap-3 rounded-[10px] border-2 border-tinta bg-estudio px-3 py-2.5 text-papel"
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-[8px] border-2 border-papel/40">
                  <Icone nome="trofeu" className="size-4 text-amarelo" />
                </span>
                <span className="text-[0.95rem] font-semibold">
                  Quiz do módulo
                  <span className="block text-[0.82rem] font-normal text-papel/75">
                    {quiz.melhor ? `Melhor nota: ${quiz.melhor.acertos} de ${quiz.melhor.total}` : "Ainda não feito"}
                  </span>
                </span>
              </Link>
            </li>
          </ol>
        </Cartao>

        <section aria-labelledby="travou-titulo" className="tijolo bg-amarelo p-5">
          <h2 id="travou-titulo" className="titulo-bloco flex items-center gap-2 text-lg">
            <Icone nome="ajuda" className="size-6" />
            Travou nesta aula?
          </h2>
          <p className="mt-1.5 text-[0.95rem]">Conte o que aconteceu. O professor responde aqui na plataforma.</p>
          <Link href={`/painel/ajuda?aula=${aula.id}`} className="botao botao-claro botao-pequeno mt-4">
            Pedir ajuda
          </Link>
        </section>
      </aside>
    </article>
  );
}

function Video({ aula }: { aula: AulaNaTrilha }) {
  if (aula.video) {
    return (
      <div className="tijolo overflow-hidden">
        <div className="aspect-video bg-estudio">
          <iframe
            src={aula.video}
            title={`Vídeo da aula: ${aula.titulo}`}
            className="size-full"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </div>
    );
  }
  return (
    <div className="pinos-claros flex aspect-video flex-col items-center justify-center gap-3 rounded-[14px] border-3 border-tinta bg-estudio p-6 text-center text-papel shadow-[6px_6px_0_var(--color-tinta)]">
      <span className="grid size-16 place-items-center rounded-full border-3 border-papel/60 bg-papel/10">
        <Icone nome="play" className="size-8" />
      </span>
      <p className="titulo-bloco text-xl">O vídeo desta aula chega em breve</p>
      <p className="max-w-md text-[0.97rem] text-papel/75">
        Enquanto isso, veja os objetivos, copie o pedido para a IA e faça a tarefa da aula.
      </p>
    </div>
  );
}
