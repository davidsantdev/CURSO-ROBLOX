import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AbasAdmin } from "@/components/plataforma/admin/AbasAdmin";
import { FormResposta } from "@/components/plataforma/admin/FormResposta";
import { dataCurta } from "@/components/plataforma/formatar";
import { Esqueleto, Etiqueta, TituloPagina } from "@/components/plataforma/ui";
import { aulaPorId } from "@/curso";
import { resolverPedidoAdmin } from "@/plataforma/acoes/admin";
import { listarPedidos, type PedidoComAluno } from "@/plataforma/ajuda";
import { exigirAdmin } from "@/plataforma/dal";
import { LIMITES } from "@/plataforma/regras";

export const metadata: Metadata = { title: "Pedidos de ajuda" };

export default function PaginaAdminAjuda() {
  return (
    <div className="space-y-6">
      <TituloPagina titulo="Pedidos de ajuda" subtitulo="Responda aqui: o aluno recebe um aviso no sino e vê a resposta na página de ajuda." />
      <Suspense
        fallback={
          <div className="tijolo p-6">
            <Esqueleto linhas={8} />
          </div>
        }
      >
        <Conteudo />
      </Suspense>
    </div>
  );
}

async function Conteudo() {
  await exigirAdmin();
  const pedidos = listarPedidos("todos");
  const abertos = pedidos.filter((p) => p.status === "aguardando");
  const outros = pedidos.filter((p) => p.status !== "aguardando");

  return (
    <div className="space-y-6">
      <AbasAdmin ativa="/admin/ajuda" abertos={abertos.length} />

      {abertos.length === 0 ? (
        <section className="tijolo bg-verde-claro p-6">
          <p className="titulo-bloco text-lg">Nenhum pedido esperando resposta.</p>
          <p className="text-tinta-suave">Quando um aluno pedir ajuda, ele aparece aqui primeiro.</p>
        </section>
      ) : (
        <ul className="space-y-5">
          {abertos.map((pedido) => (
            <Pedido key={pedido.id} pedido={pedido} />
          ))}
        </ul>
      )}

      {outros.length > 0 && (
        <details className="tijolo-leve bg-papel">
          <summary className="cursor-pointer px-5 py-4 font-semibold">Respondidos e resolvidos ({outros.length})</summary>
          <ul className="space-y-4 px-5 pb-5">
            {outros.map((pedido) => (
              <Pedido key={pedido.id} pedido={pedido} />
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}

function Pedido({ pedido }: { pedido: PedidoComAluno }) {
  const aula = pedido.aulaId ? aulaPorId(pedido.aulaId) : undefined;
  return (
    <li className="tijolo p-5">
      <div className="flex flex-wrap items-center gap-2">
        <Etiqueta cor={pedido.status === "aguardando" ? "amarelo" : pedido.status === "respondido" ? "verde" : "azul"}>
          {pedido.status === "aguardando" ? "Aguardando" : pedido.status === "respondido" ? "Respondido" : "Resolvido"}
        </Etiqueta>
        <span className="text-[0.88rem] text-tinta-suave">
          {pedido.aluno.nome} · {pedido.aluno.email} · {dataCurta(pedido.criadoEm)}
        </span>
      </div>
      <p className="titulo-bloco mt-2 text-[1.1rem]">{pedido.assunto}</p>
      {aula && (
        <Link href={`/painel/aulas/${aula.id}`} className="text-[0.88rem] font-semibold underline underline-offset-4">
          Aula: {aula.titulo} (módulo {aula.modulo.numero})
        </Link>
      )}
      <p className="mt-2 rounded-[10px] bg-chao px-3.5 py-3 whitespace-pre-line">{pedido.mensagem}</p>

      {pedido.resposta ? (
        <div className="mt-3 rounded-[10px] border-2 border-tinta bg-verde-claro p-3.5">
          <p className="text-[0.88rem] font-bold">Sua resposta{pedido.respondidoEm ? ` · ${dataCurta(pedido.respondidoEm)}` : ""}</p>
          <p className="mt-1 whitespace-pre-line">{pedido.resposta}</p>
        </div>
      ) : (
        <div className="mt-4">
          <FormResposta pedidoId={pedido.id} maximo={LIMITES.respostaAjuda.maximo} />
        </div>
      )}

      {pedido.status !== "resolvido" && (
        <form action={resolverPedidoAdmin} className="mt-3">
          <input type="hidden" name="pedido" value={pedido.id} />
          <button type="submit" className="botao botao-claro botao-mini">
            Marcar como resolvido
          </button>
        </form>
      )}
    </li>
  );
}
