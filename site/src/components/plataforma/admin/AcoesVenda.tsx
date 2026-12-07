"use client";

import { useState, useTransition } from "react";
import { CopiarTexto } from "@/components/plataforma/ui/CopiarTexto";
import { gerarLinkAdmin, reenviarAcessoAdmin, tentarEmailDeNovoAdmin } from "@/plataforma/acoes/admin";

type Props = {
  alunoId: number | null;
  nome: string;
  telefone: string | null;
  marca: string;
  /** Id do último e-mail do aluno, quando ele falhou (mostra "Tentar de novo"). */
  emailComFalha: number | null;
};

/** Ações de uma venda: reenviar o acesso por e-mail, gerar link para o WhatsApp e abrir a conversa. */
export function AcoesVenda({ alunoId, nome, telefone, marca, emailComFalha }: Props) {
  const [link, setLink] = useState<string | null>(null);
  const [aviso, setAviso] = useState("");
  const [ocupado, iniciar] = useTransition();
  const primeiroNome = nome.split(" ")[0] || nome;
  const numero = telefone?.replace(/\D/g, "") ?? "";
  const mensagem = link
    ? `Oi, ${primeiroNome}! Aqui é da equipe ${marca}. Seu acesso ao curso está liberado. Crie sua senha por este link (vale por 7 dias): ${link}`
    : `Oi, ${primeiroNome}! Aqui é da equipe ${marca}, sobre a sua compra do curso.`;

  function executar(acao: () => Promise<{ ok: boolean; mensagem?: string; link?: string }>) {
    setAviso("");
    iniciar(async () => {
      const r = await acao();
      if (r.link) setLink(r.link);
      setAviso(r.mensagem ?? (r.ok ? "" : "Não deu certo."));
    });
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {alunoId !== null && (
          <>
            <button
              type="button"
              className="botao botao-claro botao-mini"
              disabled={ocupado}
              onClick={() =>
                executar(() => (emailComFalha ? tentarEmailDeNovoAdmin(emailComFalha) : reenviarAcessoAdmin(alunoId)))
              }
            >
              {emailComFalha ? "Tentar e-mail de novo" : "Reenviar e-mail"}
            </button>
            <button
              type="button"
              className="botao botao-claro botao-mini"
              disabled={ocupado}
              onClick={() => executar(() => gerarLinkAdmin(alunoId))}
            >
              Gerar link
            </button>
          </>
        )}
        {numero.length >= 10 && (
          <a
            className="botao botao-claro botao-mini"
            href={`https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
        )}
      </div>
      {link && (
        <div className="space-y-2 rounded-[10px] border-2 border-tinta bg-verde-claro p-2.5 text-left">
          <p className="font-mono text-[0.78rem] break-all">{link}</p>
          <div className="flex flex-wrap gap-2">
            <CopiarTexto texto={link} rotulo="Copiar link" />
            <CopiarTexto texto={mensagem} rotulo="Copiar mensagem" />
          </div>
          <p className="text-[0.8rem] text-tinta-suave">Este link substitui os anteriores do aluno.</p>
        </div>
      )}
      <p aria-live="polite" className="text-[0.85rem] font-semibold">
        {aviso}
      </p>
    </div>
  );
}
