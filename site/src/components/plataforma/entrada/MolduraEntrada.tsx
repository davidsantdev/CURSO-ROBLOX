import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/Logo";

const DESTAQUES = [
  { cor: "bg-amarelo", texto: "Sua trilha mostra onde você parou e quanto falta." },
  { cor: "bg-vermelho", texto: "Estude um pouco por dia e mantenha a sequência." },
  { cor: "bg-verde", texto: "Ganhe conquistas a cada aula, tarefa e quiz." },
];

/** A moldura das telas de entrada (/entrar e /convite): painel escuro da marca e o cartão do formulário. */
export function MolduraEntrada({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="pinos min-h-dvh bg-chao p-3 sm:p-5">
      <div className="mx-auto grid min-h-[calc(100dvh-1.5rem)] max-w-6xl gap-4 sm:min-h-[calc(100dvh-2.5rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-6">
        <aside className="pinos-claros relative flex flex-col justify-between overflow-hidden rounded-[18px] border-3 border-tinta bg-estudio p-6 text-papel shadow-[6px_6px_0_var(--color-tinta)] sm:p-9">
          <Link href="/" className="w-fit rounded-md">
            <Logo claro />
          </Link>

          <div className="mt-8 lg:mt-0">
            <h1 className="titulo-display text-[2.3rem] sm:text-5xl lg:text-[3.4rem]">{titulo}</h1>
            <ul className="mt-6 hidden space-y-3 text-[1.02rem] text-papel/85 sm:block">
              {DESTAQUES.map((item) => (
                <li key={item.texto} className="flex items-start gap-3">
                  <span aria-hidden="true" className={`mt-1.5 size-3.5 shrink-0 rounded-[4px] border-2 border-papel/80 ${item.cor}`} />
                  {item.texto}
                </li>
              ))}
            </ul>
          </div>

          {/* Tijolos decorativos, empilhados como uma plataforma de obby */}
          <div aria-hidden="true" className="mt-8 hidden items-end gap-2 lg:flex">
            <span className="h-10 w-16 rounded-md border-3 border-tinta bg-amarelo shadow-[3px_3px_0_var(--color-sombra-estudio)]" />
            <span className="h-16 w-16 rounded-md border-3 border-tinta bg-azul shadow-[3px_3px_0_var(--color-sombra-estudio)]" />
            <span className="h-24 w-16 rounded-md border-3 border-tinta bg-vermelho shadow-[3px_3px_0_var(--color-sombra-estudio)]" />
            <span className="h-32 w-16 rounded-md border-3 border-tinta bg-verde shadow-[3px_3px_0_var(--color-sombra-estudio)]" />
          </div>
        </aside>

        <main className="flex items-center justify-center py-4 lg:py-10">
          <div className="w-full max-w-md">{children}</div>
        </main>
      </div>
    </div>
  );
}
