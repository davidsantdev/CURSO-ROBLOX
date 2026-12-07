import type { Metadata } from "next";
import { Suspense } from "react";
import { Inicio } from "@/components/plataforma/painel/Inicio";
import { Esqueleto } from "@/components/plataforma/ui";
import { listarPedidosDoAluno } from "@/plataforma/ajuda";
import { exigirAluno } from "@/plataforma/dal";
import { estatisticasDoAluno } from "@/plataforma/estatisticas";

export const metadata: Metadata = { title: "Início" };

export default function PaginaInicio({ searchParams }: PageProps<"/painel">) {
  return (
    <Suspense fallback={<InicioCarregando />}>
      <Conteudo searchParams={searchParams} />
    </Suspense>
  );
}

async function Conteudo({ searchParams }: { searchParams: PageProps<"/painel">["searchParams"] }) {
  const aluno = await exigirAluno();
  const { bemvindo } = await searchParams;
  const e = estatisticasDoAluno(aluno.id);
  const pedidos = listarPedidosDoAluno(aluno.id);
  return <Inicio aluno={aluno} e={e} pedidos={pedidos} bemVindo={bemvindo === "1"} />;
}

function InicioCarregando() {
  return (
    <div className="space-y-6" aria-busy="true">
      <Esqueleto linhas={2} className="max-w-md" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-32 animate-pulse rounded-[14px] bg-chao-2" />
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-12">
        <div className="h-80 animate-pulse rounded-[14px] bg-chao-2 xl:col-span-7" />
        <div className="h-80 animate-pulse rounded-[14px] bg-chao-2 xl:col-span-5" />
      </div>
    </div>
  );
}
