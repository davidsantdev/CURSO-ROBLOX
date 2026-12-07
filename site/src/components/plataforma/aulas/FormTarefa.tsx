"use client";

import { useActionState } from "react";
import { salvarTarefa, type EstadoTarefa } from "@/plataforma/acoes/tarefas";

type Props = {
  aulaId: string;
  feita: boolean;
  /** Data já formatada ("5 de dez."). */
  feitaEm: string | null;
  link: string | null;
  comentario: string | null;
  pedeLink: boolean;
  /** Na lista de tarefas: só o botão, sem os campos de link e comentário. */
  compacto?: boolean;
};

const INICIAL: EstadoTarefa = { ok: true };

/** Marca a tarefa da aula como feita (com link e comentário opcionais) ou desfaz. */
export function FormTarefa({ aulaId, feita, feitaEm, link, comentario, pedeLink, compacto = false }: Props) {
  const [estado, acao, enviando] = useActionState(salvarTarefa, INICIAL);
  const campo = "mt-1.5 w-full rounded-[10px] border-3 border-tinta bg-papel px-3.5 py-2.5 text-[1rem]";

  const mensagem = (
    <p aria-live="polite" className={`text-[0.92rem] font-semibold ${estado.ok ? "text-verde" : "text-vermelho"}`}>
      {estado.mensagem}
    </p>
  );

  if (feita) {
    return (
      <div className="space-y-3">
        <p className="flex flex-wrap items-center gap-2 font-semibold">
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-tinta bg-verde px-3 py-0.5 text-[0.88rem] text-papel">
            Feita{feitaEm ? ` em ${feitaEm}` : ""}
          </span>
        </p>
        {!compacto && link && (
          <p className="text-[0.95rem]">
            Link enviado:{" "}
            <a className="link break-all" href={link} target="_blank" rel="noopener noreferrer">
              {link}
            </a>
          </p>
        )}
        {!compacto && comentario && <p className="text-[0.95rem] text-tinta-suave">“{comentario}”</p>}
        <form action={acao} className="flex flex-wrap items-center gap-3">
          <input type="hidden" name="aula" value={aulaId} />
          <input type="hidden" name="feita" value="nao" />
          <button type="submit" className="botao botao-claro botao-mini" disabled={enviando}>
            {enviando ? "Desfazendo…" : "Desfazer"}
          </button>
          {mensagem}
        </form>
      </div>
    );
  }

  return (
    <form action={acao} className="space-y-3">
      <input type="hidden" name="aula" value={aulaId} />
      <input type="hidden" name="feita" value="sim" />
      {!compacto && pedeLink && (
        <div>
          <label htmlFor={`link-${aulaId}`} className="titulo-bloco text-[0.95rem]">
            Link do seu jogo ou do print <span className="font-normal text-tinta-suave">(opcional)</span>
          </label>
          <input
            id={`link-${aulaId}`}
            name="link"
            type="url"
            inputMode="url"
            placeholder="https://"
            maxLength={300}
            className={campo}
          />
        </div>
      )}
      {!compacto && (
        <div>
          <label htmlFor={`comentario-${aulaId}`} className="titulo-bloco text-[0.95rem]">
            Como foi? <span className="font-normal text-tinta-suave">(opcional)</span>
          </label>
          <textarea
            id={`comentario-${aulaId}`}
            name="comentario"
            rows={2}
            maxLength={1000}
            placeholder="O que deu certo, o que foi difícil…"
            className={campo}
          />
        </div>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" className={`botao ${compacto ? "botao-mini" : "botao-pequeno"}`} disabled={enviando}>
          {enviando ? "Salvando…" : "Marcar como feita"}
        </button>
        {mensagem}
      </div>
    </form>
  );
}
