import type { ReactNode } from "react";
import { Suspense } from "react";
import { BarraLateral } from "@/components/plataforma/BarraLateral";
import { MenuCelular } from "@/components/plataforma/MenuCelular";
import { Topo, TopoCarregando } from "@/components/plataforma/painel/Topo";
import { sair } from "@/plataforma/acoes/conta";
import { exigirAluno } from "@/plataforma/dal";

/**
 * A moldura da área logada (/painel e /admin): barra lateral (lg+) ou menu no topo (celular),
 * a barra de busca com sino e avatar, e o conteúdo. O que depende do aluno fica dentro de
 * Suspense; o resto sai no shell estático e aparece na hora.
 */
export function MolduraPlataforma({ children }: { children: ReactNode }) {
  return (
    <div className="pinos min-h-dvh bg-chao">
      <div className="mx-auto flex max-w-[104rem] gap-5 p-3 sm:p-4 xl:gap-7">
        {/* Na impressão (certificado) só o conteúdo sai: menus e topo somem. */}
        <div className="contents print:hidden">
          <Suspense fallback={<BarraLateral admin={false} acaoSair={sair} />}>
            <BarraDoAluno />
          </Suspense>
        </div>
        <div className="min-w-0 flex-1">
          <div className="contents print:hidden">
            <Suspense fallback={<MenuCelular admin={false} acaoSair={sair} />}>
              <MenuDoAluno />
            </Suspense>
          </div>
          <div className="mt-3 lg:mt-1 print:hidden">
            <Suspense fallback={<TopoCarregando />}>
              <Topo />
            </Suspense>
          </div>
          <main id="conteudo" className="pt-6 pb-16 sm:pt-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}

async function BarraDoAluno() {
  const aluno = await exigirAluno();
  return <BarraLateral admin={aluno.papel === "admin"} acaoSair={sair} />;
}

async function MenuDoAluno() {
  const aluno = await exigirAluno();
  return <MenuCelular admin={aluno.papel === "admin"} acaoSair={sair} />;
}
