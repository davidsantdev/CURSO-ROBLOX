import Link from "next/link";
import { site } from "@/conteudo";
import { Logo } from "./Logo";

const LINKS = [
  { href: "#como-funciona", texto: "Como funciona" },
  { href: "#conteudo", texto: "Conteúdo" },
  { href: "#pais", texto: "Para os pais" },
  { href: "#duvidas", texto: "Dúvidas" },
];

export function Cabecalho() {
  return (
    <header className="sticky top-0 z-40 border-b-3 border-tinta bg-chao/90 backdrop-blur-md">
      <div className="recipiente flex h-[4.25rem] items-center justify-between gap-6">
        <Link href="/" className="rounded-md">
          <Logo />
        </Link>

        <nav aria-label="Seções da página" className="hidden md:block">
          <ul className="flex items-center gap-7">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[0.975rem] font-semibold decoration-2 underline-offset-4 hover:underline"
                >
                  {link.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-5">
          <Link
            href="/entrar"
            className="hidden text-[0.975rem] font-semibold whitespace-nowrap decoration-2 underline-offset-4 hover:underline lg:inline"
          >
            Área do aluno
          </Link>
          <a href={site.linkInscricao} className="botao botao-pequeno whitespace-nowrap">
            <span className="sm:hidden">{site.textoBotaoCurto}</span>
            <span className="hidden sm:inline">{site.textoBotao}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
