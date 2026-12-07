import type { Metadata } from "next";
import { Suspense } from "react";
import { AbasAdmin } from "@/components/plataforma/admin/AbasAdmin";
import { AcoesAluno } from "@/components/plataforma/admin/AcoesAluno";
import { FormLiberar } from "@/components/plataforma/admin/FormLiberar";
import { dataCurta } from "@/components/plataforma/formatar";
import { BarraProgresso, Cartao, CartaoNumero, Esqueleto, Etiqueta, TituloPagina } from "@/components/plataforma/ui";
import { site } from "@/conteudo";
import { listarAlunos, resumoAdmin, type LinhaAluno } from "@/plataforma/alunos";
import { exigirAdmin } from "@/plataforma/dal";

export const metadata: Metadata = { title: "Alunos" };

const STATUS = {
  "convite-pendente": { rotulo: "Convite pendente", cor: "amarelo" },
  ativo: { rotulo: "Ativo", cor: "verde" },
  revogado: { rotulo: "Revogado", cor: "vermelho" },
} as const;

export default function PaginaAdmin() {
  return (
    <div className="space-y-6">
      <TituloPagina titulo="Admin" subtitulo="Acompanhe os alunos e libere acessos à mão quando precisar." />
      <Suspense
        fallback={
          <div className="tijolo p-6">
            <Esqueleto linhas={10} />
          </div>
        }
      >
        <Conteudo />
      </Suspense>
    </div>
  );
}

async function Conteudo() {
  const admin = await exigirAdmin();
  const resumo = resumoAdmin();
  const alunos = listarAlunos();

  return (
    <div className="space-y-6">
      <AbasAdmin ativa="/admin" abertos={resumo.pedidosAbertos} />

      <section aria-label="Resumo" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <CartaoNumero rotulo="Alunos ativos" valor={String(resumo.alunosAtivos)} detalhe="com acesso liberado" cor="verde" icone="perfil" />
        <CartaoNumero rotulo="Estudaram na semana" valor={String(resumo.ativosUltimos7Dias)} detalhe="nos últimos 7 dias" cor="azul" icone="fogo" />
        <CartaoNumero rotulo="Pedidos abertos" valor={String(resumo.pedidosAbertos)} detalhe="esperando resposta" cor="vermelho" icone="mensagem" />
        <CartaoNumero rotulo="Progresso médio" valor={`${resumo.mediaProgresso}%`} detalhe="da trilha" cor="amarelo" icone="grafico" />
      </section>

      <Cartao titulo="Liberar acesso">
        <p className="-mt-1 mb-4 text-[0.97rem] text-tinta-suave">
          As compras pela Cakto liberam o acesso sozinhas (veja a aba Vendas). Use aqui para uma cortesia ou uma compra
          feita fora da Cakto: você recebe um link para mandar ao aluno criar a senha.
        </p>
        <FormLiberar marca={site.marca} />
      </Cartao>

      <Cartao titulo={`Alunos (${alunos.length})`}>
        {alunos.length === 0 ? (
          <p className="text-tinta-suave">Ninguém por aqui ainda. Libere o primeiro acesso acima.</p>
        ) : (
          <>
            {/* Tabela no computador */}
            <div className="hidden overflow-x-auto lg:block">
              <table className="w-full text-left text-[0.95rem]">
                <thead>
                  <tr className="border-b-3 border-tinta text-[0.85rem] text-tinta-suave">
                    <th scope="col" className="py-2 pr-3 font-semibold">Aluno</th>
                    <th scope="col" className="py-2 pr-3 font-semibold">Situação</th>
                    <th scope="col" className="py-2 pr-3 font-semibold">Progresso</th>
                    <th scope="col" className="py-2 pr-3 font-semibold">Sequência</th>
                    <th scope="col" className="py-2 pr-3 font-semibold">Último acesso</th>
                    <th scope="col" className="py-2 pr-3 font-semibold">Pedidos</th>
                    <th scope="col" className="py-2 font-semibold">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-chao-2">
                  {alunos.map((aluno) => (
                    <tr key={aluno.id} className="align-top">
                      <td className="py-3 pr-3">
                        <p className="font-semibold">
                          {aluno.nome}
                          {aluno.papel === "admin" && <span className="ml-2 text-[0.8rem] text-tinta-suave">(admin)</span>}
                        </p>
                        <p className="text-[0.85rem] break-all text-tinta-suave">{aluno.email}</p>
                      </td>
                      <td className="py-3 pr-3">
                        <Etiqueta cor={STATUS[aluno.status].cor}>{STATUS[aluno.status].rotulo}</Etiqueta>
                      </td>
                      <td className="w-40 py-3 pr-3">
                        <BarraProgresso valor={aluno.percentual / 100} rotulo={`Progresso de ${aluno.nome}`} tamanho="fina" />
                        <p className="mt-1 text-[0.82rem] text-tinta-suave">{aluno.percentual}%</p>
                      </td>
                      <td className="py-3 pr-3">{aluno.sequencia} dias</td>
                      <td className="py-3 pr-3">{aluno.ultimoAcessoEm ? dataCurta(aluno.ultimoAcessoEm) : "nunca"}</td>
                      <td className="py-3 pr-3">{aluno.pedidosAbertos || "–"}</td>
                      <td className="w-64 py-3">
                        <AcoesAluno alunoId={aluno.id} nome={aluno.nome} revogado={aluno.status === "revogado"} euMesmo={aluno.id === admin.id} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Cartões no celular */}
            <ul className="space-y-4 lg:hidden">
              {alunos.map((aluno) => (
                <CartaoAluno key={aluno.id} aluno={aluno} euMesmo={aluno.id === admin.id} />
              ))}
            </ul>
          </>
        )}
      </Cartao>
    </div>
  );
}

function CartaoAluno({ aluno, euMesmo }: { aluno: LinhaAluno; euMesmo: boolean }) {
  return (
    <li className="rounded-[12px] border-3 border-tinta p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="font-semibold">{aluno.nome}</p>
          <p className="text-[0.85rem] break-all text-tinta-suave">{aluno.email}</p>
        </div>
        <Etiqueta cor={STATUS[aluno.status].cor}>{STATUS[aluno.status].rotulo}</Etiqueta>
      </div>
      <div className="mt-3">
        <BarraProgresso valor={aluno.percentual / 100} rotulo={`Progresso de ${aluno.nome}`} tamanho="fina" />
      </div>
      <p className="mt-1.5 text-[0.85rem] text-tinta-suave">
        {aluno.percentual}% · sequência {aluno.sequencia} · último acesso{" "}
        {aluno.ultimoAcessoEm ? dataCurta(aluno.ultimoAcessoEm) : "nunca"}
        {aluno.pedidosAbertos ? ` · ${aluno.pedidosAbertos} pedido(s) aberto(s)` : ""}
      </p>
      <div className="mt-3">
        <AcoesAluno alunoId={aluno.id} nome={aluno.nome} revogado={aluno.status === "revogado"} euMesmo={euMesmo} />
      </div>
    </li>
  );
}
