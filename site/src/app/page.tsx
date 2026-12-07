import type { Metadata } from "next";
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
import { Resumo } from "@/components/secoes/Resumo";
import { Rodape } from "@/components/secoes/Rodape";
import { oferta, site } from "@/conteudo";
// Só o total de minutos (server component: o conteúdo das aulas não vai para o navegador).
import { minutosDoCurso } from "@/curso";
import { urlDoSite } from "@/plataforma/acesso";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Dados estruturados do curso (schema.org), para o Google entender o que é a página.
function dadosDoCurso(): string {
  const preco = Number(oferta.preco.replace(/[^\d,]/g, "").replace(",", "."));
  const dados = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: site.titulo,
    description: site.descricao,
    inLanguage: "pt-BR",
    url: `${urlDoSite()}/`,
    provider: { "@type": "Organization", name: site.marca, url: `${urlDoSite()}/` },
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online", courseWorkload: `PT${Math.max(1, Math.round(minutosDoCurso / 60))}H` },
    ...(preco > 0 && {
      offers: { "@type": "Offer", category: "Paid", price: preco, priceCurrency: "BRL" },
    }),
  };
  // "<" escapado: o JSON não consegue fechar a tag <script>.
  return JSON.stringify(dados).replace(/</g, "\\u003c");
}

export default function Home() {
  return (
    <>
      <a
        href="#conteudo-principal"
        className="botao botao-pequeno sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
      >
        Pular para o conteúdo
      </a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: dadosDoCurso() }} />
      <Cabecalho />
      <main id="conteudo-principal">
        <Hero />
        <Resumo />
        <ComoFunciona />
        <DemoIA />
        <Personagens3D />
        <Modulos />
        <ParaQuem />
        <Oferta />
        <ParaPais />
        <Duvidas />
        <ChamadaFinal />
      </main>
      <Rodape />
    </>
  );
}
