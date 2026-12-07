import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { FormularioEntrar } from "@/components/plataforma/entrada/FormularioEntrar";
import { MolduraEntrada } from "@/components/plataforma/entrada/MolduraEntrada";
import { site } from "@/conteudo";
import { alunoAtual } from "@/plataforma/dal";

export const metadata: Metadata = {
  title: "Entrar | Kriazu",
  robots: { index: false },
};

export default function PaginaEntrar() {
  return (
    <MolduraEntrada titulo="Bora continuar seu jogo?">
      <div className="space-y-5">
        {/* Só o aviso depende da sessão; o formulário fica fixo e nunca perde o que foi digitado. */}
        <Suspense fallback={null}>
          <AvisoJaConectado />
        </Suspense>
        <FormularioEntrar emailContato={site.emailContato} />
      </div>
    </MolduraEntrada>
  );
}

async function AvisoJaConectado() {
  const aluno = await alunoAtual();
  if (!aluno) return null;
  return (
    <div role="status" className="tijolo-leve flex flex-wrap items-center justify-between gap-3 bg-verde-claro px-5 py-4">
      <p>
        Você já está conectado como <strong>{aluno.nome}</strong>.
      </p>
      <Link href="/painel" className="botao botao-pequeno">
        Ir para o painel
      </Link>
    </div>
  );
}
