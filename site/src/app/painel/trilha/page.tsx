import type { Metadata } from "next";
import { Suspense } from "react";
import { TrilhaObby } from "@/components/plataforma/aulas/TrilhaObby";
import { Esqueleto, TituloPagina } from "@/components/plataforma/ui";
import { exigirAluno } from "@/plataforma/dal";
import { estatisticasDoAluno } from "@/plataforma/estatisticas";

export const metadata: Metadata = { title: "Trilha" };

export default function PaginaTrilha() {
  return (
    <div className="space-y-6">
      <TituloPagina
        titulo="Sua trilha"
        subtitulo="O curso inteiro é um obby: cada aula é uma plataforma. Suba uma por vez, no seu ritmo."
      />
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
  return <TrilhaObby e={estatisticasDoAluno(aluno.id)} />;
}
