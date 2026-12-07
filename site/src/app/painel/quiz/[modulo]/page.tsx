import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { QuizInterativo } from "@/components/plataforma/aulas/QuizInterativo";
import { Icone } from "@/components/plataforma/Icones";
import { Esqueleto, Etiqueta } from "@/components/plataforma/ui";
import { curso, moduloPorId } from "@/curso";
import { tentativasDoQuiz } from "@/plataforma/consultas/aulas";
import { exigirAluno } from "@/plataforma/dal";

export function generateStaticParams() {
  return curso.map((modulo) => ({ modulo: modulo.id }));
}

export async function generateMetadata({ params }: PageProps<"/painel/quiz/[modulo]">): Promise<Metadata> {
  const { modulo } = await params;
  const encontrado = moduloPorId(modulo);
  return { title: encontrado ? `Quiz: ${encontrado.titulo}` : "Quiz" };
}

export default function PaginaQuiz({ params }: PageProps<"/painel/quiz/[modulo]">) {
  return (
    <Suspense
      fallback={
        <div className="tijolo p-6">
          <Esqueleto linhas={10} />
        </div>
      }
    >
      <Conteudo params={params} />
    </Suspense>
  );
}

async function Conteudo({ params }: { params: PageProps<"/painel/quiz/[modulo]">["params"] }) {
  const { modulo: id } = await params;
  const modulo = moduloPorId(id);
  if (!modulo) notFound();

  const aluno = await exigirAluno();
  const { melhor, quantidade } = tentativasDoQuiz(aluno.id, modulo.id);
  const seguinte = curso[modulo.numero];
  const proximo = seguinte
    ? { href: `/painel/aulas/${seguinte.aulas[0].id}`, rotulo: `Começar o módulo ${seguinte.numero}` }
    : { href: "/painel/certificado", rotulo: "Ver meu certificado" };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header>
        <Link href={`/painel/trilha#${modulo.id}`} className="text-[0.92rem] text-tinta-suave underline underline-offset-4 hover:text-tinta">
          ← Voltar à trilha
        </Link>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Etiqueta cor={modulo.cor}>Quiz do módulo {modulo.numero}</Etiqueta>
          <Etiqueta>{modulo.quiz.length} perguntas</Etiqueta>
          {melhor && (
            <Etiqueta cor={melhor.acertos === melhor.total ? "verde" : "papel"}>
              Melhor nota: {melhor.acertos} de {melhor.total}
            </Etiqueta>
          )}
        </div>
        <h1 className="titulo-secao mt-3 text-[2rem] sm:text-[2.5rem]">{modulo.titulo}</h1>
        <p className="mt-2 flex items-start gap-2 text-[1.02rem] text-tinta-suave">
          <Icone nome="relogio" className="mt-0.5 size-5 shrink-0" />
          Sem pressa e sem pegadinha: dá para tentar de novo quantas vezes quiser
          {quantidade > 0 ? ` (você já tentou ${quantidade === 1 ? "1 vez" : `${quantidade} vezes`}).` : "."}
        </p>
      </header>

      <QuizInterativo
        moduloId={modulo.id}
        perguntas={modulo.quiz.map((pergunta) => ({ enunciado: pergunta.enunciado, opcoes: pergunta.opcoes }))}
        proximo={proximo}
      />
    </div>
  );
}
