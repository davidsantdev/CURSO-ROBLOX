"use client";

import { Icone } from "@/components/plataforma/Icones";

/** Abre a janela de impressão do navegador (dali dá para salvar em PDF). */
export function BotaoImprimir() {
  return (
    <button type="button" className="botao" onClick={() => window.print()}>
      <Icone nome="certificado" className="size-5" />
      Imprimir ou salvar em PDF
    </button>
  );
}
