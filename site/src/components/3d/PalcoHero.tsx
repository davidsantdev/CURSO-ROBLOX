"use client";

import { Canvas } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import { CenaObby, type Fase } from "./CenaObby";
import { useVisivel } from "./useVisivel";

const PEDIDO = "Crie um obby com plataformas que somem e uma bandeira de chegada.";

function prefereMenosMovimento() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** A cena do topo: o pedido é digitado, o obby é construído e o personagem joga. */
export default function PalcoHero() {
  const caixa = useRef<HTMLDivElement>(null);
  const visivel = useVisivel(caixa);
  const [reduzido] = useState(prefereMenosMovimento);
  const [fase, setFase] = useState<Fase>(() => (reduzido ? "estatico" : "esperando"));
  const [texto, setTexto] = useState(() => (reduzido ? PEDIDO : ""));

  useEffect(() => {
    if (fase !== "esperando") return;
    const espera = window.setTimeout(() => setFase("digitando"), 700);
    return () => window.clearTimeout(espera);
  }, [fase]);

  useEffect(() => {
    if (fase !== "digitando") return;
    let letras = 0;
    let espera = 0;
    const digitar = window.setInterval(() => {
      letras += 1;
      setTexto(PEDIDO.slice(0, letras));
      if (letras >= PEDIDO.length) {
        window.clearInterval(digitar);
        espera = window.setTimeout(() => setFase("construindo"), 450);
      }
    }, 34);
    return () => {
      window.clearInterval(digitar);
      window.clearTimeout(espera);
    };
  }, [fase]);

  const digitando = fase === "esperando" || fase === "digitando";
  const podeGerar = fase === "jogando";
  const status =
    fase === "construindo" ? "Construindo o mapa" : fase === "jogando" ? "Testando o jogo" : null;

  const botaoGerar = (classe: string) =>
    reduzido ? null : (
      <button
        type="button"
        className={`botao botao-mini ${classe}`}
        disabled={!podeGerar}
        onClick={() => setFase("construindo")}
      >
        {podeGerar ? "Gerar de novo" : "Gerar"}
      </button>
    );

  return (
    <div ref={caixa} className="absolute inset-0">
      <Canvas
        flat
        shadows="percentage"
        dpr={[1, 2]}
        frameloop={reduzido ? "demand" : visivel ? "always" : "never"}
        camera={{ position: [13, 13.9, 19], fov: 28 }}
        gl={{ antialias: true, alpha: true }}
        role="img"
        aria-label="Animação: a IA constrói um obby com plataformas coloridas e um robô pula de plataforma em plataforma até a bandeira de chegada."
        fallback={
          <p className="grid h-full place-items-center p-6 text-center font-semibold">
            Seu navegador não conseguiu mostrar a animação 3D.
          </p>
        }
      >
        <CenaObby fase={fase} instantaneo={reduzido} aoConstruir={() => setFase("jogando")} />
      </Canvas>

      <div className="pointer-events-none absolute inset-x-3 top-3 sm:inset-x-auto sm:left-5 sm:top-5 sm:w-[min(34rem,calc(100%-2.5rem))]">
        <div className="tijolo-leve pointer-events-auto flex items-center gap-3 bg-papel p-3 sm:p-4">
          <div className="min-w-0 flex-1">
            <p className="text-[0.8125rem] font-semibold text-tinta-suave">Pedido para a IA</p>
            <p className="mt-0.5 min-h-[1.35em] text-[0.95rem] leading-snug font-medium sm:text-[1.05rem]">
              {texto}
              {digitando && <span className="cursor-digitando" aria-hidden="true" />}
            </p>
          </div>
          {botaoGerar("hidden sm:inline-flex")}
        </div>
      </div>

      {/* No celular, o botão fica no canto de baixo para o pedido ter a largura toda. */}
      <div className="absolute right-3 bottom-3 sm:hidden">{botaoGerar("")}</div>

      {status && (
        <p
          role="status"
          className="absolute bottom-3 left-3 rounded-full border-[3px] border-tinta bg-papel px-3.5 py-1.5 text-[0.875rem] font-semibold sm:bottom-5 sm:left-5"
        >
          {status}
        </p>
      )}
    </div>
  );
}
