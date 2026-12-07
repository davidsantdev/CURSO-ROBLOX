"use client";

import { useEffect, useRef, useState } from "react";
import { Icone } from "../Icones";

type Props = {
  texto: string;
  /** Texto do botão, ex.: "Copiar pedido". Padrão: "Copiar". */
  rotulo?: string;
};

type Estado = "parado" | "copiado" | "erro";

// Quanto tempo o "Copiado!" fica na tela antes de o botão voltar ao normal.
const TEMPO_DO_AVISO = 2500;

/**
 * Botão que copia `texto` e troca para "Copiado!" por um instante. Quem chama mostra o texto
 * na tela: se o navegador bloquear a cópia, o aviso pede para copiar à mão.
 */
export function CopiarTexto({ texto, rotulo = "Copiar" }: Props) {
  const [estado, setEstado] = useState<Estado>("parado");
  const temporizador = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Não deixa o temporizador mexer no estado depois que o botão sai da tela.
  useEffect(() => {
    const ref = temporizador;
    return () => clearTimeout(ref.current);
  }, []);

  async function copiar() {
    clearTimeout(temporizador.current);
    try {
      await navigator.clipboard.writeText(texto);
    } catch {
      // A API só existe em https (e no localhost) e o navegador pode negar a permissão.
      // O aviso de erro fica até o próximo clique: é uma instrução, precisa de tempo para ler.
      setEstado("erro");
      return;
    }
    setEstado("copiado");
    temporizador.current = setTimeout(() => setEstado("parado"), TEMPO_DO_AVISO);
  }

  const copiado = estado === "copiado";

  return (
    <span className="inline-flex flex-wrap items-center gap-x-3 gap-y-2">
      <button
        type="button"
        onClick={copiar}
        className={`botao botao-mini ${copiado ? "bg-verde-claro" : "botao-claro"}`}
      >
        {/* As duas legendas (ícone e texto) ficam empilhadas: o botão fica com a largura da maior
            e não pula; a escondida (invisible) também sai do nome que o leitor de tela anuncia. */}
        <span className="grid">
          <span className={`col-start-1 row-start-1 flex items-center justify-center gap-2 ${copiado ? "invisible" : ""}`}>
            <Icone nome="copiar" className="size-4" />
            {rotulo}
          </span>
          <span className={`col-start-1 row-start-1 flex items-center justify-center gap-2 ${copiado ? "" : "invisible"}`}>
            <Icone nome="check" className="size-4" />
            Copiado!
          </span>
        </span>
      </button>
      <span role="status" className={estado === "erro" ? "text-[0.875rem] font-semibold text-tinta" : "sr-only"}>
        {estado === "erro" ? "Não deu para copiar. Selecione o texto e copie." : copiado ? "Copiado!" : ""}
      </span>
    </span>
  );
}
