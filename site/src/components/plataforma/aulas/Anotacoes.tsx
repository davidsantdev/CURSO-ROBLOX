"use client";

import { useRef, useState } from "react";
import { salvarAnotacaoAcao } from "@/plataforma/acoes/aulas";

type Situacao = "salvo" | "editando" | "salvando" | "erro";

const LIMITE = 5000;
const ESPERA_MS = 1000;

/** Bloco de notas da aula: salva sozinho quando você para de digitar e quando sai do campo. */
export function Anotacoes({ aulaId, inicial }: { aulaId: string; inicial: string }) {
  const [texto, setTexto] = useState(inicial);
  const [situacao, setSituacao] = useState<Situacao>("salvo");
  const [erro, setErro] = useState("");
  const ultimoSalvo = useRef(inicial);
  const espera = useRef<number | undefined>(undefined);

  async function salvar(valor: string) {
    window.clearTimeout(espera.current);
    if (valor === ultimoSalvo.current) {
      setSituacao("salvo");
      return;
    }
    setSituacao("salvando");
    const resultado = await salvarAnotacaoAcao(aulaId, valor);
    if (resultado.ok) {
      ultimoSalvo.current = valor;
      setSituacao("salvo");
      setErro("");
    } else {
      setSituacao("erro");
      setErro(resultado.mensagem ?? "Não deu para salvar.");
    }
  }

  const aviso =
    situacao === "salvando"
      ? "Salvando…"
      : situacao === "editando"
        ? "Digitando…"
        : situacao === "erro"
          ? erro
          : texto
            ? "Salvo"
            : "";

  return (
    <div>
      <label htmlFor={`anotacao-${aulaId}`} className="sr-only">
        Suas anotações desta aula
      </label>
      <textarea
        id={`anotacao-${aulaId}`}
        value={texto}
        maxLength={LIMITE}
        rows={5}
        placeholder="Anote o que aprendeu, dúvidas para depois, ideias para o seu jogo…"
        onChange={(evento) => {
          const valor = evento.target.value;
          setTexto(valor);
          setSituacao("editando");
          window.clearTimeout(espera.current);
          espera.current = window.setTimeout(() => salvar(valor), ESPERA_MS);
        }}
        onBlur={() => salvar(texto)}
        className="w-full resize-y rounded-[10px] border-3 border-tinta bg-papel px-3.5 py-3 text-[1rem] leading-relaxed"
      />
      <div className="mt-1 flex justify-between gap-3 text-[0.85rem]">
        <p aria-live="polite" className={situacao === "erro" ? "font-semibold text-vermelho" : "text-tinta-suave"}>
          {aviso}
        </p>
        <p className="text-tinta-suave">
          {texto.length}/{LIMITE}
        </p>
      </div>
    </div>
  );
}
