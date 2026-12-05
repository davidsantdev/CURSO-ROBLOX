import { Cabecalho } from "@/components/Cabecalho";
import { ChamadaFinal } from "@/components/secoes/ChamadaFinal";
import { ComoFunciona } from "@/components/secoes/ComoFunciona";
import { DemoIA } from "@/components/secoes/DemoIA";
import { Duvidas } from "@/components/secoes/Duvidas";
import { Hero } from "@/components/secoes/Hero";
import { Modulos } from "@/components/secoes/Modulos";
import { Oferta } from "@/components/secoes/Oferta";
import { ParaPais } from "@/components/secoes/ParaPais";
import { ParaQuem } from "@/components/secoes/ParaQuem";
import { Personagens3D } from "@/components/secoes/Personagens3D";
import { Professor } from "@/components/secoes/Professor";
import { Resumo } from "@/components/secoes/Resumo";
import { Rodape } from "@/components/secoes/Rodape";

export default function Home() {
  return (
    <>
      <a
        href="#conteudo-principal"
        className="botao botao-pequeno sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
      >
        Pular para o conteúdo
      </a>
      <Cabecalho />
      <main id="conteudo-principal">
        <Hero />
        <Resumo />
        <ComoFunciona />
        <DemoIA />
        <Personagens3D />
        <Modulos />
        <ParaQuem />
        <Professor />
        <Oferta />
        <ParaPais />
        <Duvidas />
        <ChamadaFinal />
      </main>
      <Rodape />
    </>
  );
}
