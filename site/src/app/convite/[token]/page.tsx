import type { Metadata } from "next";
import { io } from "next/cache";
import Link from "next/link";
import { Suspense } from "react";
import { FormPedirLink } from "@/components/plataforma/entrada/FormPedirLink";
import { FormularioConvite } from "@/components/plataforma/entrada/FormularioConvite";
import { MolduraEntrada } from "@/components/plataforma/entrada/MolduraEntrada";
import { Esqueleto } from "@/components/plataforma/ui";
import { site } from "@/conteudo";
import { validarConvite } from "@/plataforma/acesso";
import { SENHA_MINIMA } from "@/plataforma/senhas";

export const metadata: Metadata = {
  title: "Criar senha | Kriazu",
  robots: { index: false },
  // O token está no endereço: não pode vazar para outros sites pelo cabeçalho Referer.
  referrer: "no-referrer",
};

export default function PaginaConvite({ params }: PageProps<"/convite/[token]">) {
  return (
    <MolduraEntrada titulo="Seu acesso chegou!">
      <Suspense
        fallback={
          <div className="tijolo p-8">
            <Esqueleto linhas={5} />
          </div>
        }
      >
        <Conteudo params={params} />
      </Suspense>
    </MolduraEntrada>
  );
}

async function Conteudo({ params }: { params: PageProps<"/convite/[token]">["params"] }) {
  const { token } = await params;
  // A validação lê o banco e o relógio: precisa rodar a cada pedido, nunca no prerender.
  await io();
  const convite = validarConvite(token);

  if (!convite) {
    return (
      <div className="tijolo p-6 sm:p-8">
        <h2 className="titulo-secao text-[1.8rem]">Este link não vale mais</h2>
        <p className="mt-3 text-tinta-suave">
          Os links de acesso valem por 7 dias e funcionam uma vez só. Se você já criou sua senha, é só entrar.
        </p>
        <Link href="/entrar" className="botao mt-5">
          Ir para a entrada
        </Link>
        <div className="mt-7 border-t-3 border-dashed border-tinta/30 pt-5">
          <p className="titulo-bloco">Precisa de um link novo?</p>
          <p className="mt-1 mb-3 text-[0.95rem] text-tinta-suave">
            Mandamos para o seu e-mail. Se não chegar, escreva para{" "}
            <a className="link text-tinta" href={`mailto:${site.emailContato}`}>
              {site.emailContato}
            </a>
            .
          </p>
          <FormPedirLink id="convite-link" />
        </div>
      </div>
    );
  }

  return (
    <FormularioConvite
      token={token}
      nome={convite.nome}
      email={convite.email}
      novaSenha={convite.temSenha}
      senhaMinima={SENHA_MINIMA}
      linkTermos={site.linkTermos}
      linkPrivacidade={site.linkPrivacidade}
    />
  );
}
