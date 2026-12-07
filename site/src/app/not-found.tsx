import Link from "next/link";
import { Logo } from "@/components/Logo";
import { site } from "@/conteudo";

export default function NaoEncontrada() {
  return (
    <main className="pinos grid min-h-dvh place-items-center bg-chao p-4">
      <div className="tijolo w-full max-w-lg p-7 text-center sm:p-10">
        <div className="flex justify-center">
          <Link href="/" className="rounded-md">
            <Logo />
          </Link>
        </div>
        <p className="titulo-display mt-8 text-[4.5rem] leading-none">404</p>
        <h1 className="titulo-secao mt-3 text-[1.8rem]">Essa fase não existe</h1>
        <p className="mt-3 text-tinta-suave">
          O endereço pode estar errado ou a página mudou de lugar. Volte para o começo e siga por lá.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="botao">
            Ir para o início
          </Link>
          <Link href="/entrar" className="botao botao-claro">
            Área do aluno
          </Link>
        </div>
        <p className="mt-6 text-[0.95rem] text-tinta-suave">
          Precisa de ajuda?{" "}
          <a className="link text-tinta" href={`mailto:${site.emailContato}`}>
            {site.emailContato}
          </a>
        </p>
      </div>
    </main>
  );
}
