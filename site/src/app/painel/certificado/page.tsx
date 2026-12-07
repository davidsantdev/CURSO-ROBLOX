import type { Metadata } from "next";
import { createHash } from "node:crypto";
import Link from "next/link";
import { Suspense } from "react";
import { Logo } from "@/components/Logo";
import { dataLonga, horasAproximadas, plural } from "@/components/plataforma/formatar";
import { Icone } from "@/components/plataforma/Icones";
import { BotaoImprimir } from "@/components/plataforma/progresso/BotaoImprimir";
import { AnelProgresso, Esqueleto } from "@/components/plataforma/ui";
import { site } from "@/conteudo";
import { minutosDoCurso, nomeDoCurso } from "@/curso";
import { exigirAluno } from "@/plataforma/dal";
import { estatisticasDoAluno } from "@/plataforma/estatisticas";

export const metadata: Metadata = { title: "Certificado" };

const CORES_DA_MOLDURA = ["bg-amarelo", "bg-azul", "bg-vermelho", "bg-verde"];

export default function PaginaCertificado() {
  return (
    <Suspense
      fallback={
        <div className="tijolo p-6">
          <Esqueleto linhas={8} />
        </div>
      }
    >
      <Conteudo />
    </Suspense>
  );
}

async function Conteudo() {
  const aluno = await exigirAluno();
  const e = estatisticasDoAluno(aluno.id);

  if (e.aulas.percentual < 100) {
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <h1 className="titulo-secao text-[2rem] sm:text-[2.5rem]">Seu certificado</h1>
        <section className="tijolo flex flex-col items-center gap-5 p-6 text-center sm:p-10">
          <AnelProgresso valor={e.aulas.percentual / 100} tamanho={150} cor="verde" rotulo="Progresso até o certificado">
            <Icone nome="cadeado" className="size-9" />
          </AnelProgresso>
          <div>
            <p className="titulo-bloco text-[1.35rem]">Ele aparece aqui quando você concluir as {e.aulas.total} aulas</p>
            <p className="mt-2 text-tinta-suave">
              Você já fez {e.aulas.percentual}% da trilha. Faltam {plural(e.aulas.aulasRestantes, "aula", "aulas")}.
            </p>
          </div>
          {e.continuar && (
            <Link href={`/painel/aulas/${e.continuar.aula.id}`} className="botao">
              Continuar a trilha
              <Icone nome="seta" className="size-5" />
            </Link>
          )}
        </section>
      </div>
    );
  }

  // A data de conclusão é a da última aula concluída.
  const conclusao = Object.values(e.progressoPorAula)
    .map((p) => p.concluidaEm)
    .filter((data): data is string => Boolean(data))
    .sort()
    .at(-1)!;
  const codigo = createHash("sha256")
    .update(`${aluno.id}:${aluno.email}:${conclusao}`)
    .digest("hex")
    .slice(0, 12)
    .toUpperCase()
    .replace(/(.{4})(?=.)/g, "$1-");

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
        <h1 className="titulo-secao text-[2rem] sm:text-[2.5rem]">Seu certificado</h1>
        <BotaoImprimir />
      </div>

      <section
        aria-label="Certificado de conclusão"
        className="tijolo relative overflow-hidden bg-papel px-6 py-10 text-center sm:px-14 sm:py-14 print:border-tinta print:shadow-none"
      >
        <div aria-hidden="true" className="absolute inset-x-0 top-0 flex h-4">
          {Array.from({ length: 24 }, (_, i) => (
            <span key={i} className={`flex-1 border-r-2 border-b-3 border-tinta ${CORES_DA_MOLDURA[i % 4]}`} />
          ))}
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 flex h-4">
          {Array.from({ length: 24 }, (_, i) => (
            <span key={i} className={`flex-1 border-r-2 border-t-3 border-tinta ${CORES_DA_MOLDURA[(i + 2) % 4]}`} />
          ))}
        </div>

        <div className="flex justify-center">
          <Logo />
        </div>
        <p className="mt-8 text-[0.95rem] font-bold tracking-[0.18em] text-tinta-suave uppercase">Certificado de conclusão</p>
        <p className="mt-6 text-[1.1rem]">Certificamos que</p>
        <p className="titulo-display mt-3 text-[2.6rem] sm:text-[3.4rem]">{aluno.nome}</p>
        <p className="mx-auto mt-5 max-w-xl text-[1.1rem] leading-relaxed">
          concluiu o curso <strong>{nomeDoCurso}</strong>, com carga horária de {horasAproximadas(minutosDoCurso)} de
          aulas, tarefas práticas e quizzes, em {dataLonga(conclusao)}.
        </p>

        <div className="mt-12 grid items-end gap-8 sm:grid-cols-2">
          <div>
            <div className="mx-auto w-56 border-t-3 border-tinta pt-2">
              <p className="font-semibold">Equipe {site.marca}</p>
            </div>
          </div>
          <div className="text-[0.9rem] text-tinta-suave">
            <p>Código de verificação</p>
            <p className="font-mono text-[1.05rem] font-semibold text-tinta">{codigo}</p>
          </div>
        </div>
      </section>

      <p className="text-center text-[0.9rem] text-tinta-suave print:hidden">
        Dica: na janela de impressão, escolha “Salvar como PDF” e a orientação paisagem.
      </p>
    </div>
  );
}
