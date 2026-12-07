import Link from "next/link";
import { projetos } from "@/conteudo";
import { Icone } from "@/components/plataforma/Icones";
import { Robozinho } from "@/components/plataforma/Robozinho";
import { BarraProgresso, Etiqueta, FUNDO_CLARO, FUNDO_FORTE, TEXTO_NO_FORTE } from "@/components/plataforma/ui";
import type { Estatisticas, ResumoModulo } from "@/plataforma/estatisticas";

// Altura de cada nó no desktop: o caminho sobe e desce como as plataformas de um obby.
const ZIGUEZAGUE = ["md:mt-8", "md:mt-1", "md:mt-10", "md:mt-3", "md:mt-6"];

/** A trilha do curso como um obby: cada módulo é uma fase, cada aula uma plataforma. */
export function TrilhaObby({ e }: { e: Estatisticas }) {
  const atualId = e.continuar?.aula.id;
  return (
    <div className="space-y-6">
      <section aria-label="Progresso geral" className="tijolo flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="min-w-0 flex-1">
          <p className="titulo-bloco text-lg">
            {e.aulas.concluidas} de {e.aulas.total} aulas · {e.aulas.percentual}%
          </p>
          <div className="mt-2.5">
            <BarraProgresso valor={e.aulas.percentual / 100} cor="verde" rotulo="Progresso da trilha" tamanho="grossa" />
          </div>
          <p className="mt-2.5 text-[0.93rem] text-tinta-suave">
            Todas as aulas ficam liberadas, mas a ordem recomendada é esta: cada módulo usa o que veio antes.
          </p>
        </div>
        {e.continuar ? (
          <Link href={`/painel/aulas/${e.continuar.aula.id}`} className="botao shrink-0">
            {e.continuar.motivo === "inicio" ? "Começar" : "Continuar"}
            <Icone nome="seta" className="size-5" />
          </Link>
        ) : (
          <Link href="/painel/certificado" className="botao shrink-0">
            Ver certificado
          </Link>
        )}
      </section>

      <ol className="space-y-6">
        {e.modulos.map((resumo) => (
          <Fase key={resumo.modulo.id} resumo={resumo} e={e} atualId={atualId} />
        ))}
      </ol>
    </div>
  );
}

function Fase({ resumo, e, atualId }: { resumo: ResumoModulo; e: Estatisticas; atualId: string | undefined }) {
  const { modulo, concluidas, total, estado, melhorQuiz } = resumo;
  const projeto = modulo.projeto ? projetos.find((p) => p.id === modulo.projeto) : undefined;
  const situacao =
    estado === "concluido" ? (
      <Etiqueta cor="verde">Concluído</Etiqueta>
    ) : estado === "em-andamento" ? (
      <Etiqueta cor="amarelo">
        {concluidas} de {total}
      </Etiqueta>
    ) : (
      <Etiqueta>{total} aulas</Etiqueta>
    );

  return (
    <li id={modulo.id} className="tijolo scroll-mt-6 overflow-hidden">
      <div className={`flex flex-wrap items-center gap-3 border-b-3 border-tinta px-5 py-4 ${FUNDO_CLARO[modulo.cor]}`}>
        <span
          className={`grid size-12 shrink-0 place-items-center rounded-[10px] border-3 border-tinta font-mono text-lg font-bold ${FUNDO_FORTE[modulo.cor]} ${TEXTO_NO_FORTE[modulo.cor]}`}
        >
          {String(modulo.numero).padStart(2, "0")}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[0.85rem] font-semibold text-tinta-suave">
            Módulo {modulo.numero}
            {projeto ? ` · Projeto: ${projeto.nome}` : ""}
          </p>
          <h2 className="titulo-bloco text-[1.2rem] sm:text-xl">{modulo.titulo}</h2>
        </div>
        {situacao}
      </div>

      <div className="relative px-4 pt-5 pb-6 sm:px-6 md:pt-14 md:pb-10">
        <span aria-hidden="true" className="absolute top-[58%] right-10 left-10 hidden border-t-3 border-dashed border-tinta/25 md:block" />
        <ol className="relative grid gap-3 md:grid-cols-5 md:gap-4">
          {modulo.aulas.map((aula, i) => {
            const feita = e.progressoPorAula[aula.id]?.concluida ?? false;
            const aqui = aula.id === atualId;
            // A aula atual é branca com um contorno amarelo: assim não se confunde com as
            // concluídas dos módulos amarelos.
            const fundo = feita
              ? `${FUNDO_FORTE[modulo.cor]} ${TEXTO_NO_FORTE[modulo.cor]}`
              : aqui
                ? "bg-papel outline-4 outline-offset-3 outline-amarelo"
                : "bg-papel";
            return (
              <li key={aula.id} className={`relative ${ZIGUEZAGUE[i]}`}>
                {/* No celular o marcador fica acima da aula, no fluxo; no computador, flutua sobre ela. */}
                {aqui && (
                  <span className="mb-2 flex items-end gap-1.5 md:absolute md:-top-11 md:left-1/2 md:mb-0 md:-translate-x-1/2">
                    <Robozinho className="h-10 w-auto" />
                    <span className="mb-1 rounded-full border-2 border-tinta bg-papel px-2 py-0.5 text-[0.72rem] font-bold whitespace-nowrap">
                      Você está aqui
                    </span>
                  </span>
                )}
                <Link
                  href={`/painel/aulas/${aula.id}`}
                  className={`flex h-full min-h-[7.5rem] flex-col justify-between gap-2 rounded-[12px] border-3 border-tinta p-3 shadow-[4px_4px_0_var(--color-tinta)] transition-transform hover:-translate-y-0.5 ${fundo}`}
                >
                  <span className="flex items-center justify-between gap-2 text-[0.8rem] font-bold">
                    Aula {i + 1}
                    {feita && (
                      <span className="grid size-6 place-items-center rounded-md border-2 border-current">
                        <Icone nome="check" className="size-3.5" />
                        <span className="sr-only">(concluída)</span>
                      </span>
                    )}
                  </span>
                  <span className="line-clamp-3 text-[0.95rem] leading-snug font-semibold">{aula.titulo}</span>
                  <span className="text-[0.8rem] opacity-80">{aula.minutos} min</span>
                </Link>
              </li>
            );
          })}
          <li className={`relative ${ZIGUEZAGUE[4]}`}>
            <Link
              href={`/painel/quiz/${modulo.id}`}
              className="pinos-claros flex h-full min-h-[7.5rem] flex-col justify-between gap-2 rounded-[12px] border-3 border-tinta bg-estudio p-3 text-papel shadow-[4px_4px_0_var(--color-tinta)] transition-transform hover:-translate-y-0.5"
            >
              <span className="flex items-center justify-between gap-2 text-[0.8rem] font-bold">
                Quiz
                <Icone nome="trofeu" className="size-5 text-amarelo" />
              </span>
              <span className="text-[0.95rem] leading-snug font-semibold">Quiz do módulo</span>
              <span className="text-[0.8rem] text-papel/80">
                {melhorQuiz ? `Melhor nota: ${melhorQuiz.acertos} de ${melhorQuiz.total}` : "Fazer quiz"}
              </span>
            </Link>
          </li>
        </ol>
      </div>
    </li>
  );
}
