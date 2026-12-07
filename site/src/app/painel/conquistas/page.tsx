import type { Metadata } from "next";
import { Suspense } from "react";
import { dataCurta } from "@/components/plataforma/formatar";
import { Icone } from "@/components/plataforma/Icones";
import { BarraProgresso, Esqueleto, FUNDO_FORTE, TEXTO_NO_FORTE, TituloPagina } from "@/components/plataforma/ui";
import { exigirAluno } from "@/plataforma/dal";
import { estatisticasDoAluno } from "@/plataforma/estatisticas";
import { CONQUISTAS } from "@/plataforma/regras";

export const metadata: Metadata = { title: "Conquistas" };

export default function PaginaConquistas() {
  return (
    <div className="space-y-6">
      <TituloPagina titulo="Conquistas" subtitulo="Cada uma marca um passo da sua jornada de criador. Algumas chegam rápido, outras pedem constância." />
      <Suspense
        fallback={
          <div className="tijolo p-6">
            <Esqueleto linhas={8} />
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
  const ganhas = new Map(e.conquistas.map((c) => [c.id, c.ganhaEm]));

  // Dados simples (as conquistas têm funções): primeiro as ganhas, depois as que estão mais perto.
  const lista = CONQUISTAS.map((c) => {
    const { atual, alvo } = c.progresso(e.base);
    return {
      id: c.id,
      titulo: c.titulo,
      descricao: c.descricao,
      comoGanhar: c.comoGanhar,
      icone: c.icone,
      cor: c.cor,
      ganhaEm: ganhas.get(c.id) ?? null,
      atual,
      alvo,
    };
  }).sort((a, b) => {
    if (a.ganhaEm && b.ganhaEm) return a.ganhaEm.localeCompare(b.ganhaEm);
    if (a.ganhaEm || b.ganhaEm) return a.ganhaEm ? -1 : 1;
    return b.atual / b.alvo - a.atual / a.alvo;
  });

  return (
    <div className="space-y-6">
      <section aria-label="Resumo" className="tijolo flex flex-col gap-4 bg-amarelo-claro p-5 sm:flex-row sm:items-center sm:p-6">
        <span className="grid size-16 shrink-0 place-items-center rounded-[14px] border-3 border-tinta bg-amarelo">
          <Icone nome="trofeu" className="size-8" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="titulo-secao text-[1.7rem]">
            Você tem {ganhas.size} de {CONQUISTAS.length} conquistas
          </p>
          <div className="mt-2 max-w-xl">
            <BarraProgresso valor={ganhas.size / CONQUISTAS.length} cor="amarelo" rotulo="Conquistas ganhas" />
          </div>
        </div>
      </section>

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {lista.map((c) =>
          c.ganhaEm ? (
            <li key={c.id} className="tijolo flex flex-col p-5">
              <span
                className={`grid size-14 place-items-center rounded-[12px] border-3 border-tinta shadow-[3px_3px_0_var(--color-tinta)] ${FUNDO_FORTE[c.cor]} ${TEXTO_NO_FORTE[c.cor]}`}
              >
                <Icone nome={c.icone} className="size-7" />
              </span>
              <p className="titulo-bloco mt-4 text-[1.15rem]">{c.titulo}</p>
              <p className="mt-1 flex-1 text-[0.95rem] text-tinta-suave">{c.descricao}</p>
              <p className="mt-3 text-[0.85rem] font-semibold text-verde">Ganha em {dataCurta(c.ganhaEm)}</p>
            </li>
          ) : (
            <li key={c.id} className="flex flex-col rounded-[14px] border-3 border-dashed border-tinta/35 bg-papel/60 p-5">
              <span className="grid size-14 place-items-center rounded-[12px] border-3 border-tinta/30 bg-chao text-tinta/45">
                <Icone nome={c.icone} className="size-7" />
              </span>
              <p className="titulo-bloco mt-4 flex items-center gap-2 text-[1.15rem] text-tinta/75">
                {c.titulo}
                <Icone nome="cadeado" className="size-4" />
                <span className="sr-only">(bloqueada)</span>
              </p>
              <p className="mt-1 flex-1 text-[0.95rem] text-tinta-suave">{c.comoGanhar}</p>
              <div className="mt-3">
                <BarraProgresso valor={c.alvo ? c.atual / c.alvo : 0} cor={c.cor} rotulo={`Progresso: ${c.titulo}`} tamanho="fina" />
                <p className="mt-1 text-[0.8rem] text-tinta-suave">
                  {c.atual} de {c.alvo}
                </p>
              </div>
            </li>
          ),
        )}
      </ul>
    </div>
  );
}
