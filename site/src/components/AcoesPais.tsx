"use client";

import { useState } from "react";

/** Botões para enviar a mensagem aos pais: WhatsApp, e-mail ou copiar. O link da página vai junto. */
export function AcoesPais({ mensagem, assunto }: { mensagem: string; assunto: string }) {
  const [aviso, setAviso] = useState("");

  function textoCompleto() {
    return `${mensagem}\n\n${window.location.origin}${window.location.pathname}`;
  }

  function enviarWhatsApp() {
    window.open(`https://wa.me/?text=${encodeURIComponent(textoCompleto())}`, "_blank", "noopener,noreferrer");
  }

  function enviarEmail() {
    window.location.href = `mailto:?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(textoCompleto())}`;
  }

  async function copiar() {
    try {
      await navigator.clipboard.writeText(textoCompleto());
      setAviso("Mensagem copiada. Agora é só colar na conversa.");
    } catch {
      setAviso("Não deu para copiar automaticamente. Selecione o texto da mensagem e copie.");
    }
  }

  return (
    <div className="mt-6">
      <div className="flex flex-wrap gap-3">
        <button type="button" className="botao botao-pequeno" onClick={enviarWhatsApp}>
          Enviar pelo WhatsApp
        </button>
        <button type="button" className="botao botao-pequeno botao-claro" onClick={enviarEmail}>
          Enviar por e-mail
        </button>
        <button type="button" className="botao botao-pequeno botao-claro" onClick={copiar}>
          Copiar mensagem
        </button>
      </div>
      <p role="status" className="mt-3 min-h-[1.5em] text-[0.95rem] font-semibold text-tinta">
        {aviso}
      </p>
    </div>
  );
}
