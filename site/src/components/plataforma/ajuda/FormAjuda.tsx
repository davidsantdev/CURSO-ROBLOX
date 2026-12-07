"use client";

import { useActionState, useState } from "react";
import { GRADE } from "@/curso/grade";
import { pedirAjuda, type EstadoAjuda } from "@/plataforma/acoes/ajuda";

const INICIAL: EstadoAjuda = { ok: true, enviados: 0 };

type Props = {
  aulaInicial: string;
  limites: { assunto: { minimo: number; maximo: number }; mensagem: { minimo: number; maximo: number } };
};

/** Formulário de pedido de ajuda. A lista de aulas vem da grade pública (só ids e títulos). */
export function FormAjuda({ aulaInicial, limites }: Props) {
  const [estado, acao, enviando] = useActionState(pedirAjuda, INICIAL);
  // O formulário recomeça (campos limpos) a cada pedido enviado com sucesso.
  return <Campos key={estado.enviados} estado={estado} acao={acao} enviando={enviando} aulaInicial={estado.enviados ? "" : aulaInicial} limites={limites} />;
}

function Campos({
  estado,
  acao,
  enviando,
  aulaInicial,
  limites,
}: Props & { estado: EstadoAjuda; acao: (formData: FormData) => void; enviando: boolean }) {
  // Campos no estado: o React limpa o formulário a cada envio, e num erro o texto não pode sumir.
  // (Num envio certo, o componente inteiro recomeça pelo key do pai.)
  const [assunto, setAssunto] = useState("");
  const [aula, setAula] = useState(aulaInicial);
  const [mensagem, setMensagem] = useState("");
  const campo = "mt-1.5 w-full rounded-[10px] border-3 border-tinta bg-papel px-3.5 py-2.5 text-[1rem]";

  return (
    <form action={acao} className="space-y-4">
      <div>
        <label htmlFor="assunto" className="titulo-bloco text-[0.95rem]">
          Assunto
        </label>
        <input
          id="assunto"
          name="assunto"
          required
          minLength={limites.assunto.minimo}
          maxLength={limites.assunto.maximo}
          value={assunto}
          onChange={(evento) => setAssunto(evento.target.value)}
          placeholder="Ex.: a plataforma não some quando eu piso"
          className={campo}
        />
      </div>
      <div>
        <label htmlFor="aula" className="titulo-bloco text-[0.95rem]">
          Sobre qual aula? <span className="font-normal text-tinta-suave">(opcional)</span>
        </label>
        <select id="aula" name="aula" value={aula} onChange={(evento) => setAula(evento.target.value)} className={campo}>
          <option value="">Nenhuma aula específica</option>
          {GRADE.map((modulo, i) => (
            <optgroup key={modulo.id} label={`Módulo ${i + 1}: ${modulo.titulo}`}>
              {modulo.aulas.map((aula) => (
                <option key={aula.id} value={aula.id}>
                  {aula.titulo}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="mensagem" className="titulo-bloco text-[0.95rem]">
          O que aconteceu?
        </label>
        <textarea
          id="mensagem"
          name="mensagem"
          required
          rows={6}
          minLength={limites.mensagem.minimo}
          maxLength={limites.mensagem.maximo}
          value={mensagem}
          onChange={(evento) => setMensagem(evento.target.value)}
          placeholder="Conte o que você fez, o que esperava e o que aconteceu. Se tiver código, cole aqui."
          aria-describedby="contador-mensagem"
          className={campo}
        />
        <p id="contador-mensagem" className="mt-1 text-right text-[0.85rem] text-tinta-suave">
          {mensagem.length}/{limites.mensagem.maximo}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" className="botao" disabled={enviando}>
          {enviando ? "Enviando…" : "Enviar pedido"}
        </button>
        <p aria-live="polite" className={`text-[0.95rem] font-semibold ${estado.ok ? "text-verde" : "text-vermelho"}`}>
          {estado.mensagem}
        </p>
      </div>
    </form>
  );
}
