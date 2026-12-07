"use client";

import { useState, useTransition } from "react";
import { CopiarTexto } from "@/components/plataforma/ui/CopiarTexto";
import { gerarLinkAdmin, reativarAcessoAdmin, revogarAcessoAdmin } from "@/plataforma/acoes/admin";

type Props = { alunoId: number; nome: string; revogado: boolean; euMesmo: boolean };

/** Ações de um aluno na lista do admin: gerar link novo e revogar ou reativar (com confirmação). */
export function AcoesAluno({ alunoId, nome, revogado, euMesmo }: Props) {
  const [link, setLink] = useState<string | null>(null);
  const [confirmando, setConfirmando] = useState(false);
  const [aviso, setAviso] = useState("");
  const [ocupado, iniciar] = useTransition();

  function gerarLink() {
    setAviso("");
    iniciar(async () => {
      const r = await gerarLinkAdmin(alunoId);
      if (r.ok && r.link) setLink(r.link);
      else setAviso(r.mensagem ?? "Não deu para gerar o link.");
    });
  }

  function alternarAcesso() {
    setAviso("");
    iniciar(async () => {
      const r = revogado ? await reativarAcessoAdmin(alunoId) : await revogarAcessoAdmin(alunoId);
      setConfirmando(false);
      setAviso(r.mensagem ?? "");
    });
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        <button type="button" className="botao botao-claro botao-mini" onClick={gerarLink} disabled={ocupado}>
          Gerar novo link
        </button>
        {!euMesmo &&
          (confirmando ? (
            <>
              <button
                type="button"
                className={`botao botao-mini ${revogado ? "" : "bg-vermelho text-papel"}`}
                onClick={alternarAcesso}
                disabled={ocupado}
              >
                {revogado ? `Sim, reativar ${nome.split(" ")[0]}` : `Sim, revogar ${nome.split(" ")[0]}`}
              </button>
              <button type="button" className="botao botao-claro botao-mini" onClick={() => setConfirmando(false)}>
                Cancelar
              </button>
            </>
          ) : (
            <button type="button" className="botao botao-claro botao-mini" onClick={() => setConfirmando(true)}>
              {revogado ? "Reativar" : "Revogar acesso"}
            </button>
          ))}
      </div>
      {link && (
        <div className="space-y-2 rounded-[10px] border-2 border-tinta bg-verde-claro p-2.5 text-left">
          <p className="font-mono text-[0.78rem] break-all">{link}</p>
          <CopiarTexto texto={link} rotulo="Copiar link" />
        </div>
      )}
      <p aria-live="polite" className="text-[0.85rem] font-semibold">
        {aviso}
      </p>
    </div>
  );
}
