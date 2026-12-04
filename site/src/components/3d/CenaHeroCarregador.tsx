"use client";

import dynamic from "next/dynamic";

/** Aparece enquanto o 3D baixa: a mesma barra do pedido, ainda vazia. */
function BarraCarregando() {
  return (
    <div className="absolute inset-x-3 top-3 sm:inset-x-auto sm:left-5 sm:top-5 sm:w-[min(34rem,calc(100%-2.5rem))]">
      <div className="tijolo-leve bg-papel p-3 sm:p-4">
        <p className="text-[0.8125rem] font-semibold text-tinta-suave">Pedido para a IA</p>
        <p className="mt-0.5 min-h-[1.35em]" />
      </div>
    </div>
  );
}

// O Three.js é pesado: baixa separado, depois que o texto da página já apareceu.
const PalcoHero = dynamic(() => import("./PalcoHero"), {
  ssr: false,
  loading: BarraCarregando,
});

export function CenaHeroCarregador() {
  return <PalcoHero />;
}
