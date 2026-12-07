import type { Metadata } from "next";
import { Suspense } from "react";
import { AbasAdmin } from "@/components/plataforma/admin/AbasAdmin";
import { AcoesVenda } from "@/components/plataforma/admin/AcoesVenda";
import { reais } from "@/components/plataforma/formatar";
import { Icone } from "@/components/plataforma/Icones";
import { Cartao, CartaoNumero, Esqueleto, Etiqueta, TituloPagina } from "@/components/plataforma/ui";
import { CopiarTexto } from "@/components/plataforma/ui/CopiarTexto";
import { site } from "@/conteudo";
import type { CorTijolo } from "@/curso/tipos";
import { resumoAdmin } from "@/plataforma/alunos";
import { exigirAdmin } from "@/plataforma/dal";
import { situacaoDaIntegracao } from "@/plataforma/integracoes";
import { listarEventos, listarVendas, resumoVendas, type LinhaVenda } from "@/plataforma/pedidos";
import { formatarData } from "@/plataforma/tempo";

export const metadata: Metadata = { title: "Vendas" };

// Eventos para marcar no webhook da Cakto (Integrações > Webhooks).
const EVENTOS_DO_WEBHOOK = [
  "purchase_approved",
  "refund",
  "chargeback",
  "pix_gerado",
  "boleto_gerado",
  "purchase_refused",
  "pix_expirado",
  "smart_installment_late",
  "smart_installment_late_recovered",
  "smart_installment_canceled",
  "purchase_email_failed",
];

const STATUS_PAGAMENTO: Record<string, { rotulo: string; cor: CorTijolo | "papel" | "tinta" }> = {
  paid: { rotulo: "Pago", cor: "verde" },
  waiting_payment: { rotulo: "Aguardando", cor: "amarelo" },
  refused: { rotulo: "Recusado", cor: "vermelho" },
  canceled: { rotulo: "Cancelado", cor: "papel" },
  refunded: { rotulo: "Reembolsado", cor: "vermelho" },
  refund_requested: { rotulo: "Pediu reembolso", cor: "amarelo" },
  chargedback: { rotulo: "Chargeback", cor: "vermelho" },
  MED: { rotulo: "Pix contestado (MED)", cor: "vermelho" },
};

const ACESSO: Record<LinhaVenda["acesso"], { rotulo: string; cor: CorTijolo | "papel" | "tinta" }> = {
  liberado: { rotulo: "Acesso liberado", cor: "verde" },
  suspenso: { rotulo: "Acesso suspenso", cor: "amarelo" },
  retirado: { rotulo: "Acesso retirado", cor: "vermelho" },
  "sem-acesso": { rotulo: "Sem acesso", cor: "papel" },
};

const EMAIL: Record<string, string> = {
  enviado: "E-mail enviado",
  pendente: "E-mail na fila",
  enviando: "Enviando e-mail",
  falhou: "E-mail falhou",
  "sem-provedor": "E-mail não configurado",
  cancelado: "E-mail cancelado",
};

const RESULTADO: Record<string, { rotulo: string; cor: CorTijolo | "papel" | "tinta" }> = {
  processado: { rotulo: "Processado", cor: "verde" },
  ignorado: { rotulo: "Ignorado", cor: "papel" },
  recusado: { rotulo: "Recusado", cor: "vermelho" },
  erro: { rotulo: "Erro", cor: "vermelho" },
};

export default function PaginaVendas() {
  return (
    <div className="space-y-6">
      <TituloPagina titulo="Admin" subtitulo="Vendas pela Cakto: quem comprou, o acesso e o e-mail de cada um." />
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

function dataHora(iso: string): string {
  return formatarData(iso, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
}

async function Conteudo() {
  await exigirAdmin();
  const integracao = situacaoDaIntegracao();
  const resumo = resumoVendas();
  const vendas = listarVendas();
  const eventos = listarEventos();
  const { pedidosAbertos } = resumoAdmin();
  const tudoPronto = integracao.checkout && integracao.segredo && integracao.email && integracao.https;

  return (
    <div className="space-y-6">
      <AbasAdmin ativa="/admin/vendas" abertos={pedidosAbertos} />

      <section aria-label="Resumo das vendas" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <CartaoNumero rotulo="Compras ativas" valor={String(resumo.pagas)} detalhe="com acesso liberado" cor="verde" icone="check" />
        <CartaoNumero rotulo="Aguardando pagamento" valor={String(resumo.aguardando)} detalhe="Pix ou boleto gerado" cor="amarelo" icone="relogio" />
        <CartaoNumero rotulo="E-mails com problema" valor={String(resumo.emailsComProblema)} detalhe="mande o link à mão" cor="vermelho" icone="mensagem" />
        <CartaoNumero rotulo="Avisos com erro" valor={String(resumo.avisosComErro)} detalhe="nos últimos 7 dias" cor="azul" icone="sino" />
      </section>

      <Cartao titulo={tudoPronto ? "Integração com a Cakto: tudo ligado" : "Ligar a Cakto: o que falta"} cor={tudoPronto ? "verde" : "amarelo"}>
        <ol className="space-y-4">
          <Passo feito={integracao.checkout} titulo="Link do checkout">
            Em <code>src/conteudo.ts</code>, cole em <code>linkCheckout</code> o link do checkout da Cakto
            (https://pay.cakto.com.br/...). Os botões “{site.textoBotao}” passam a levar para lá.
          </Passo>
          <Passo feito={integracao.urlConfigurada && integracao.https} titulo="Endereço do site com https">
            Defina a variável <code>URL_DO_SITE</code> com o endereço público (ex.: https://kriazu.com). Hoje:{" "}
            <code>{integracao.urlSite}</code>.
          </Passo>
          <Passo feito={integracao.segredo} titulo="Webhook (aviso de pagamento)">
            Na Cakto, em Integrações › Webhooks, crie um webhook para o produto do curso com esta URL e marque os eventos
            abaixo. A <strong>chave secreta</strong> do webhook vai, exatamente igual, na variável{" "}
            <code>CAKTO_WEBHOOK_SECRET</code>.
            <span className="mt-2 flex flex-wrap items-center gap-2">
              <code className="rounded-[8px] border-2 border-tinta bg-papel px-2 py-1 break-all">{integracao.urlWebhook}</code>
              <CopiarTexto texto={integracao.urlWebhook} rotulo="Copiar URL" />
            </span>
            <span className="mt-2 block text-[0.9rem] text-tinta-suave">Eventos: {EVENTOS_DO_WEBHOOK.join(", ")}.</span>
          </Passo>
          <Passo feito={integracao.email} titulo="E-mail do acesso">
            Crie uma conta no Resend (resend.com), verifique o domínio do site e defina <code>RESEND_API_KEY</code> e{" "}
            <code>EMAIL_REMETENTE</code> (ex.: <code>{site.marca} &lt;acesso@seudominio.com&gt;</code>). Sem isso, o
            acesso é liberado do mesmo jeito, mas o link precisa ser mandado à mão.
          </Passo>
          <Passo feito={null} titulo="Página de obrigado">
            No produto da Cakto, aba Upsell/Downsell › “Página de obrigado e upsell”: ligue a chave e cole esta URL no
            campo de pagamentos aprovados. Quem pagou cria a senha ali mesmo, sem esperar o e-mail. Em Canais de entrega,
            escolha “Área de membros externa”.
            <span className="mt-2 flex flex-wrap items-center gap-2">
              <code className="rounded-[8px] border-2 border-tinta bg-papel px-2 py-1 break-all">{integracao.urlObrigado}</code>
              <CopiarTexto texto={integracao.urlObrigado} rotulo="Copiar URL" />
            </span>
          </Passo>
        </ol>
      </Cartao>

      <Cartao titulo={`Vendas (${vendas.length})`}>
        {vendas.length === 0 ? (
          <p className="text-tinta-suave">
            Nenhuma venda ainda. Quando a Cakto avisar um pagamento, ele aparece aqui e o acesso é liberado sozinho.
          </p>
        ) : (
          <ul className="divide-y-2 divide-chao-2">
            {vendas.map((venda) => (
              <LinhaDeVenda key={venda.id} venda={venda} />
            ))}
          </ul>
        )}
      </Cartao>

      <Cartao titulo="Últimos avisos da Cakto">
        {eventos.length === 0 ? (
          <p className="text-tinta-suave">
            Nenhum aviso recebido ainda. Depois de cadastrar o webhook, use “Enviar evento de teste” na Cakto: ele aparece
            aqui como <strong>Ignorado</strong> (o teste usa um produto de exemplo), o que prova que a ligação funciona.
          </p>
        ) : (
          <ul className="space-y-2.5">
            {eventos.map((evento) => (
              <li key={evento.id} className="flex flex-wrap items-start gap-x-3 gap-y-1 text-[0.92rem]">
                <span className="w-28 shrink-0 text-tinta-suave">{dataHora(evento.recebidoEm)}</span>
                <Etiqueta cor={RESULTADO[evento.resultado]?.cor ?? "papel"}>{RESULTADO[evento.resultado]?.rotulo ?? evento.resultado}</Etiqueta>
                <code className="shrink-0">{evento.evento ?? "—"}</code>
                <span className="min-w-0 flex-1 basis-60">{evento.detalhe}</span>
              </li>
            ))}
          </ul>
        )}
      </Cartao>
    </div>
  );
}

function Passo({ feito, titulo, children }: { feito: boolean | null; titulo: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span
        aria-hidden="true"
        className={`mt-0.5 grid size-7 shrink-0 place-items-center rounded-[8px] border-3 border-tinta ${
          feito === null ? "bg-papel" : feito ? "bg-verde text-papel" : "bg-vermelho text-papel"
        }`}
      >
        {feito === null ? <Icone nome="seta" className="size-4" /> : feito ? <Icone nome="check" className="size-4" /> : "!"}
      </span>
      <div className="min-w-0 text-[0.97rem] leading-relaxed">
        <p className="font-bold">
          {titulo}
          <span className="sr-only">{feito === null ? " (confira na Cakto)" : feito ? " (pronto)" : " (falta)"}</span>
        </p>
        <p>{children}</p>
      </div>
    </li>
  );
}

function LinhaDeVenda({ venda }: { venda: LinhaVenda }) {
  const pagamento = STATUS_PAGAMENTO[venda.status] ?? { rotulo: venda.status, cor: "papel" as const };
  const acesso = ACESSO[venda.acesso];
  const emailComFalha = venda.emailStatus === "falhou" && venda.emailId ? venda.emailId : null;
  return (
    <li className="grid gap-3 py-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1.1fr)] lg:items-start">
      <div className="min-w-0">
        <p className="font-semibold">{venda.nome ?? "Sem nome"}</p>
        <p className="text-[0.88rem] break-all text-tinta-suave">{venda.email}</p>
        <p className="mt-1 text-[0.82rem] text-tinta-suave">
          {dataHora(venda.criadoEm)}
          {venda.refId ? ` · pedido ${venda.refId}` : ""}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Etiqueta cor={pagamento.cor}>{pagamento.rotulo}</Etiqueta>
        <Etiqueta cor={acesso.cor}>{acesso.rotulo}</Etiqueta>
        <span className="w-full text-[0.85rem] text-tinta-suave">
          {[venda.metodo, venda.valorCentavos !== null ? reais(venda.valorCentavos) : null].filter(Boolean).join(" · ")}
          {venda.emailStatus ? ` · ${EMAIL[venda.emailStatus] ?? venda.emailStatus}` : ""}
          {venda.emailCaktoFalhou ? " · o e-mail da Cakto não chegou ao comprador" : ""}
        </span>
        {venda.emailErro && venda.emailStatus === "falhou" && (
          <span className="w-full text-[0.82rem] text-vermelho">{venda.emailErro}</span>
        )}
      </div>
      <AcoesVenda
        alunoId={venda.acesso === "liberado" ? venda.alunoId : null}
        nome={venda.nome ?? venda.email}
        telefone={venda.telefone}
        marca={site.marca}
        emailComFalha={emailComFalha}
      />
    </li>
  );
}
