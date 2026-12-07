"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { Icone } from "../Icones";
import {
  estadoDoItem,
  ITEM_ADMIN,
  ITEM_PERFIL,
  NAVEGACAO,
  type ItemNavegacao,
  type PropsDoMenu,
} from "../navegacao";

/*
 * Uso interno: as telas usam BarraLateral e MenuCelular, que desenham o Logo no servidor
 * e passam para cá. Este arquivo não importa o Logo de propósito (veja BarraLateral.tsx).
 */

type Props = PropsDoMenu & {
  /** O Logo já desenhado no servidor. */
  logo: ReactNode;
};

// A borda de 3px existe no ativo e no inativo, para o texto não pular quando o item acende.
const ITEM =
  "flex min-h-11 w-full items-center gap-3 rounded-[12px] border-3 px-3 py-2 text-left text-base leading-tight transition-colors";
const ITEM_INATIVO = "border-transparent font-semibold text-[#c6cbe6] hover:bg-white/10 hover:text-papel";
const ITEM_ATIVO =
  "border-sombra-estudio bg-amarelo font-bold text-tinta shadow-[4px_4px_0_var(--color-sombra-estudio)]";

function ItemDoMenu({ item, caminho, aoEscolher }: { item: ItemNavegacao; caminho: string; aoEscolher?: () => void }) {
  const estado = estadoDoItem(caminho, item);
  return (
    <li>
      <Link
        href={item.href}
        // "page" no endereço exato; numa página de dentro da seção (uma aula acende a Trilha), "true".
        aria-current={estado === "pagina" ? "page" : estado === "secao" ? "true" : undefined}
        onClick={aoEscolher}
        className={`${ITEM} ${estado ? ITEM_ATIVO : ITEM_INATIVO}`}
      >
        <Icone nome={item.icone} className="size-5" />
        {item.rotulo}
      </Link>
    </li>
  );
}

function BotaoSair() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={`${ITEM} ${ITEM_INATIVO} cursor-pointer disabled:cursor-wait disabled:opacity-70`}
    >
      <Icone nome="sair" className="size-5" />
      {pending ? "Saindo…" : "Sair"}
    </button>
  );
}

/** Os itens do menu e o rodapé (Perfil, Admin e Sair). */
function ItensDoMenu({
  admin,
  acaoSair,
  aoEscolher,
  celular = false,
}: PropsDoMenu & { aoEscolher?: () => void; celular?: boolean }) {
  const caminho = usePathname();
  const rodape = admin ? [ITEM_PERFIL, ITEM_ADMIN] : [ITEM_PERFIL];

  return (
    <>
      <ul className={`grid gap-1.5 ${celular ? "min-[28rem]:grid-cols-2" : ""}`}>
        {NAVEGACAO.map((item) => (
          <ItemDoMenu key={item.href} item={item} caminho={caminho} aoEscolher={aoEscolher} />
        ))}
      </ul>
      <div className={`border-t-2 border-white/10 pt-3 ${celular ? "mt-3" : "mt-auto"}`}>
        <ul className={`grid gap-1.5 ${celular ? "grid-cols-2 min-[28rem]:grid-cols-3" : ""}`}>
          {rodape.map((item) => (
            <ItemDoMenu key={item.href} item={item} caminho={caminho} aoEscolher={aoEscolher} />
          ))}
          <li>
            <form action={acaoSair}>
              <BotaoSair />
            </form>
          </li>
        </ul>
      </div>
    </>
  );
}

/** A barra lateral escura (lg+). Fica grudada na altura da tela enquanto a página rola. */
export function MenuPlataformaLateral({ logo, admin, acaoSair }: Props) {
  return (
    <nav
      aria-label="Menu da plataforma"
      className="sticky top-4 hidden h-[calc(100dvh-2rem)] w-56 shrink-0 flex-col overflow-y-auto rounded-[20px] bg-tinta p-3 text-papel shadow-[6px_6px_0_var(--color-sombra-estudio)] lg:flex xl:w-64"
    >
      <Link href="/painel" className="mb-7 flex rounded-[10px] px-3 pt-3 pb-1">
        {logo}
      </Link>
      <ItensDoMenu admin={admin} acaoSair={acaoSair} />
    </nav>
  );
}

/**
 * O topo do celular (< lg): logo e um botão Menu (details/summary) que abre os mesmos itens
 * por cima da página. Sem JavaScript o details já abre e fecha; com ele, o menu também fecha
 * ao escolher um item, com Esc, ao tocar fora e quando a rota muda.
 */
export function MenuPlataformaCelular({ logo, admin, acaoSair }: Props) {
  const caminho = usePathname();
  // Guarda em que rota o menu foi aberto: se a rota muda (inclusive no voltar), ele já está fechado.
  const [abertoEm, setAbertoEm] = useState<string | null>(null);
  const aberto = abertoEm === caminho;
  const resumo = useRef<HTMLElement>(null);

  const fechar = () => setAbertoEm(null);

  // Esc fecha e devolve o foco ao botão, para quem navega pelo teclado não se perder.
  useEffect(() => {
    if (!aberto) return;
    function aoTeclar(evento: KeyboardEvent) {
      if (evento.key !== "Escape") return;
      setAbertoEm(null);
      resumo.current?.focus();
    }
    document.addEventListener("keydown", aoTeclar);
    return () => document.removeEventListener("keydown", aoTeclar);
  }, [aberto]);

  return (
    // A faixa de 12px em cima (pt-3, compensada pelo -mt-3) tem a cor do chão: quando o topo
    // gruda, o conteúdo que rola por baixo some ali, em vez de aparecer cortado acima da barra.
    <div className="sticky top-0 z-40 -mt-3 bg-chao pt-3 lg:hidden">
      {aberto && <div aria-hidden="true" onClick={fechar} className="fixed inset-0 bg-tinta/30" />}
      <div className="relative flex items-center justify-between gap-3 rounded-[16px] bg-tinta p-2 text-papel shadow-[4px_4px_0_var(--color-sombra-estudio)]">
        <Link href="/painel" onClick={fechar} className="flex rounded-[10px] px-2 py-1.5">
          {logo}
        </Link>
        <details
          open={aberto}
          onToggle={(evento) => setAbertoEm(evento.currentTarget.open ? caminho : null)}
          className="group"
        >
          <summary
            ref={resumo}
            className="flex min-h-11 cursor-pointer items-center gap-2 rounded-[10px] border-3 border-sombra-estudio bg-amarelo px-3.5 text-[0.9375rem] font-bold text-tinta shadow-[3px_3px_0_var(--color-sombra-estudio)] select-none"
          >
            <Icone nome="menu" className="size-5 group-open:hidden" />
            <Icone nome="fechar" className="hidden size-5 group-open:block" />
            Menu
          </summary>
          <nav
            aria-label="Menu da plataforma"
            className="absolute inset-x-0 top-[calc(100%+0.75rem)] flex max-h-[calc(100dvh-6.5rem)] flex-col overflow-y-auto rounded-[16px] bg-tinta p-3 text-papel shadow-[6px_6px_0_var(--color-sombra-estudio)]"
          >
            <ItensDoMenu admin={admin} acaoSair={acaoSair} aoEscolher={fechar} celular />
          </nav>
        </details>
      </div>
    </div>
  );
}
