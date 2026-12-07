// Configuração das integrações (Cakto e e-mail), lida das variáveis de ambiente e de src/conteudo.ts.
// Só roda no servidor do Next (usa o atalho @/ e o conteúdo do site). Sem "server-only" de propósito:
// o instrumentation.ts também importa este arquivo, e lá esse pacote não pode ser usado.
import { oferta, site } from "@/conteudo";
import { urlDoSite } from "@/plataforma/acesso";
import { idDaOferta, listaDeIds } from "@/plataforma/cakto";
import { enviarPendentes, provedorDeEmail, type ConfigEnvio } from "@/plataforma/emails";
import type { Aceitos } from "@/plataforma/pedidos";

/** Cookie com o segredo da compra feita neste navegador (ver src/plataforma/cakto.ts). */
export const COOKIE_COMPRA = "kriazu_compra";
export const VALIDADE_COOKIE_COMPRA_S = 30 * 24 * 60 * 60;

/** Caminho do webhook, para cadastrar na Cakto. */
export const CAMINHO_WEBHOOK = "/api/cakto/webhook";

/** Segredo do webhook (Cakto > Integrações > Webhooks > o seu webhook). Vazio = webhook recusa tudo. */
export function segredoDoWebhook(): string {
  return process.env.CAKTO_WEBHOOK_SECRET?.trim() ?? "";
}

/**
 * Ofertas e produtos que contam como compra do curso: a oferta do link de checkout de
 * src/conteudo.ts, mais as de CAKTO_OFERTAS e os produtos de CAKTO_PRODUTOS (separados por vírgula).
 */
export function ofertasAceitas(): Aceitos {
  const daPagina = idDaOferta(oferta.linkCheckout);
  return {
    ofertas: [...(daPagina ? [daPagina] : []), ...listaDeIds(process.env.CAKTO_OFERTAS)],
    produtos: listaDeIds(process.env.CAKTO_PRODUTOS),
  };
}

export function configEnvio(): ConfigEnvio {
  return { marca: site.marca, emailContato: site.emailContato };
}

/** Envia os e-mails da fila. Nunca lança: o que falhar fica marcado na fila e é tentado de novo. */
export async function enviarEmailsAgora(): Promise<void> {
  try {
    await enviarPendentes(configEnvio());
  } catch (erro) {
    console.error("[kriazu] Falha ao enviar a fila de e-mails:", erro);
  }
}

type GlobalComReenvio = typeof globalThis & { __kriazuReenvioEmails?: ReturnType<typeof setInterval> };

/**
 * Tenta de novo, a cada 5 minutos, os e-mails que falharam (provedor fora do ar, por exemplo).
 * Chamado uma vez pelo src/instrumentation.ts quando o servidor sobe.
 */
export function iniciarReenvioDeEmails(): void {
  const global = globalThis as GlobalComReenvio;
  if (global.__kriazuReenvioEmails) return;
  global.__kriazuReenvioEmails = setInterval(() => {
    if (provedorDeEmail()) void enviarEmailsAgora();
  }, 5 * 60_000);
  // Não segura o processo vivo (o build e os scripts terminam normalmente).
  global.__kriazuReenvioEmails.unref?.();
}

/** O que falta configurar, para o checklist do admin. */
export function situacaoDaIntegracao(): {
  checkout: boolean;
  segredo: boolean;
  email: boolean;
  urlSite: string;
  urlConfigurada: boolean;
  https: boolean;
  urlWebhook: string;
  urlObrigado: string;
} {
  const urlSite = urlDoSite();
  return {
    checkout: idDaOferta(oferta.linkCheckout) !== null,
    segredo: segredoDoWebhook() !== "",
    email: provedorDeEmail() !== null,
    urlSite,
    urlConfigurada: Boolean(process.env.URL_DO_SITE?.trim()),
    https: urlSite.startsWith("https://"),
    urlWebhook: `${urlSite}${CAMINHO_WEBHOOK}`,
    urlObrigado: `${urlSite}/obrigado`,
  };
}
