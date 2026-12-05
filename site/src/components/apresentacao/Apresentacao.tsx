"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { slides } from "@/apresentacao";
import { SlideAtual, slideEscuro } from "./Slides";

const TOTAL = slides.length;

/** O número do slide fica no endereço (#5), para voltar ao mesmo ponto ao recarregar. */
function lerSlideDoEndereco() {
  const numero = Number.parseInt(window.location.hash.slice(1), 10);
  if (!Number.isFinite(numero)) return 0;
  return Math.min(Math.max(numero - 1, 0), TOTAL - 1);
}

function alternarTelaCheia() {
  if (document.fullscreenElement) void document.exitFullscreen();
  else void document.documentElement.requestFullscreen().catch(() => {});
}

/**
 * A apresentação do curso, em slides 16:9.
 * Teclado: setas, Page Up/Down e espaço passam os slides; Home e End vão ao começo e ao fim;
 * N mostra a fala sugerida; F liga e desliga a tela cheia.
 */
export default function Apresentacao() {
  const [indice, setIndice] = useState(lerSlideDoEndereco);
  const [notas, setNotas] = useState(false);
  const [controles, setControles] = useState(true);
  const [telaCheia, setTelaCheia] = useState(false);
  const relogioControles = useRef(0);
  const toque = useRef<{ x: number; y: number } | null>(null);
  const canal = useRef<BroadcastChannel | null>(null);

  const slide = slides[indice];
  const proximo = slides[indice + 1];

  const irPara = useCallback((destino: number) => {
    const novo = Math.min(Math.max(destino, 0), TOTAL - 1);
    setIndice(novo);
    window.history.replaceState(null, "", `#${novo + 1}`);
    canal.current?.postMessage(novo);
  }, []);

  // Duas janelas abertas (uma com a fala, outra em tela cheia) andam juntas.
  useEffect(() => {
    if (typeof BroadcastChannel === "undefined") return;
    const c = new BroadcastChannel("apresentacao-do-curso");
    c.onmessage = (evento: MessageEvent<unknown>) => {
      if (typeof evento.data !== "number") return;
      const novo = Math.min(Math.max(evento.data, 0), TOTAL - 1);
      setIndice(novo);
      window.history.replaceState(null, "", `#${novo + 1}`);
    };
    canal.current = c;
    return () => {
      c.close();
      canal.current = null;
    };
  }, []);

  // Os controles somem quando o mouse fica parado, para não aparecer na gravação.
  const mostrarControles = useCallback(() => {
    setControles(true);
    window.clearTimeout(relogioControles.current);
    relogioControles.current = window.setTimeout(() => setControles(false), 2500);
  }, []);

  useEffect(() => {
    relogioControles.current = window.setTimeout(() => setControles(false), 4000);
    return () => window.clearTimeout(relogioControles.current);
  }, []);

  useEffect(() => {
    function aoTeclar(evento: KeyboardEvent) {
      // Teclas que outro elemento já usou (girar o personagem, por exemplo) ficam com ele.
      if (evento.defaultPrevented || evento.altKey || evento.ctrlKey || evento.metaKey) return;
      const alvo = evento.target instanceof Element ? evento.target : null;
      const emBotao = alvo?.closest("button, a, input, textarea, select") != null;

      switch (evento.key) {
        case "ArrowRight":
        case "ArrowDown":
        case "PageDown":
          irPara(indice + 1);
          break;
        case " ":
        case "Enter":
          if (emBotao) return;
          irPara(indice + 1);
          break;
        case "ArrowLeft":
        case "ArrowUp":
        case "PageUp":
        case "Backspace":
          irPara(indice - 1);
          break;
        case "Home":
          irPara(0);
          break;
        case "End":
          irPara(TOTAL - 1);
          break;
        case "n":
        case "N":
          setNotas((visivel) => !visivel);
          break;
        case "f":
        case "F":
          alternarTelaCheia();
          break;
        default:
          return;
      }
      evento.preventDefault();
    }

    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, [indice, irPara]);

  useEffect(() => {
    const aoMudarEndereco = () => setIndice(lerSlideDoEndereco());
    const aoMudarTela = () => setTelaCheia(Boolean(document.fullscreenElement));
    window.addEventListener("hashchange", aoMudarEndereco);
    document.addEventListener("fullscreenchange", aoMudarTela);
    return () => {
      window.removeEventListener("hashchange", aoMudarEndereco);
      document.removeEventListener("fullscreenchange", aoMudarTela);
    };
  }, []);

  // No celular e no tablet: deslizar o dedo para os lados passa os slides.
  function aoTocar(evento: PointerEvent<HTMLElement>) {
    if (evento.pointerType !== "touch") return;
    if (evento.target instanceof Element && evento.target.closest("[data-sem-gesto]")) return;
    toque.current = { x: evento.clientX, y: evento.clientY };
  }

  function aoSoltar(evento: PointerEvent<HTMLElement>) {
    const inicio = toque.current;
    toque.current = null;
    if (!inicio) return;
    const dx = evento.clientX - inicio.x;
    const dy = evento.clientY - inicio.y;
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return;
    irPara(indice + (dx < 0 ? 1 : -1));
  }

  const visiveis = controles || notas;

  const botoes = (
    <>
      <button
        type="button"
        className="botao botao-mini botao-claro"
        onClick={() => irPara(indice - 1)}
        disabled={indice === 0}
        aria-label="Slide anterior"
      >
        ←
      </button>
      <span className="rounded-lg bg-papel px-3 py-2 font-mono text-[0.875rem] font-semibold text-tinta tabular-nums">
        {indice + 1} / {TOTAL}
      </span>
      <button
        type="button"
        className="botao botao-mini botao-claro"
        onClick={() => irPara(indice + 1)}
        disabled={indice === TOTAL - 1}
        aria-label="Próximo slide"
      >
        →
      </button>
      <button
        type="button"
        className="botao botao-mini"
        aria-pressed={notas}
        onClick={() => setNotas((visivel) => !visivel)}
      >
        {notas ? "Esconder fala" : "Fala sugerida"}
      </button>
      <button type="button" className="botao botao-mini botao-claro" onClick={alternarTelaCheia}>
        {telaCheia ? "Sair da tela cheia" : "Tela cheia"}
      </button>
    </>
  );

  return (
    <div
      className={`fixed inset-0 flex flex-col bg-sombra-estudio ${visiveis ? "" : "cursor-none"}`}
      onMouseMove={mostrarControles}
    >
      <main className="relative grid min-h-0 flex-1 place-items-center @container-size">
        <section
          aria-roledescription="slide"
          aria-label={`${indice + 1} de ${TOTAL}: ${slide.rotulo}`}
          className="relative aspect-video w-[min(100cqw,calc(100cqh*16/9))] overflow-hidden bg-chao text-tinta @container"
          onPointerDown={aoTocar}
          onPointerUp={aoSoltar}
          onPointerCancel={() => {
            toque.current = null;
          }}
        >
          <div key={indice} className="ap-entrar absolute inset-0">
            <SlideAtual slide={slide} />
          </div>
          <div
            aria-hidden="true"
            className={`absolute bottom-0 left-0 h-[0.35cqw] transition-[width] duration-300 ${
              slideEscuro(slide) ? "bg-amarelo" : "bg-tinta"
            }`}
            style={{ width: `${((indice + 1) / TOTAL) * 100}%` }}
          />
        </section>

        {/* Sem a fala aberta, os controles flutuam sobre o slide e somem com o mouse parado. */}
        {!notas && (
          <nav
            aria-label="Controles da apresentação"
            className={`absolute right-3 bottom-3 flex items-center gap-2 transition-opacity duration-300 focus-within:opacity-100 ${
              controles ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <p className="mr-2 hidden rounded-lg bg-tinta/85 px-3 py-2 text-[0.8125rem] text-papel lg:block">
              ← → passar · N fala sugerida · F tela cheia
            </p>
            {botoes}
          </nav>
        )}
      </main>

      {/* Com a fala aberta, os controles ficam no painel de baixo, fora do slide. */}
      {notas && (
        <aside
          aria-label="Fala sugerida"
          className="grid max-h-[36vh] shrink-0 gap-6 overflow-y-auto border-t-3 border-estudio-3 bg-estudio px-6 py-5 text-papel lg:grid-cols-[minmax(0,1fr)_auto]"
        >
          <div>
            <p className="text-[0.8125rem] font-bold text-amarelo">Fala sugerida · {slide.rotulo}</p>
            <p className="mt-2 max-w-[75ch] text-[1.125rem] leading-relaxed">{slide.notas}</p>
          </div>
          <div className="text-[0.9375rem] text-[#b9bfdc]">
            <nav aria-label="Controles da apresentação" className="flex flex-wrap items-center gap-2">
              {botoes}
            </nav>
            <p className="mt-3">{proximo ? `Próximo: ${proximo.rotulo}` : "Este é o último slide."}</p>
          </div>
        </aside>
      )}

      <p aria-live="polite" className="sr-only">
        Slide {indice + 1} de {TOTAL}: {slide.rotulo}
      </p>
    </div>
  );
}
