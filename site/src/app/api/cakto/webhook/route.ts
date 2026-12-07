import { after } from "next/server";
import { conferirOrigem, lerEntrega } from "@/plataforma/cakto";
import { enviarEmailsAgora, ofertasAceitas, segredoDoWebhook } from "@/plataforma/integracoes";
import { podeTentar, registrarFalha } from "@/plataforma/limite";
import { processarEntrega, registrarEvento } from "@/plataforma/pedidos";

// Um aviso da Cakto tem poucos KB. Corpo maior que isso não é dela.
const TAMANHO_MAXIMO = 512 * 1024;

function responder(status: number, corpo: Record<string, unknown>): Response {
  return Response.json(corpo, { status, headers: { "Cache-Control": "no-store" } });
}

// Registra recusas sem deixar alguém encher o banco mandando lixo: no máximo 30 por 10 minutos.
function registrarRecusa(evento: string | null, detalhe: string): void {
  const chave = "cakto.recusas";
  if (!podeTentar(chave, 30, 10 * 60_000)) return;
  registrarFalha(chave);
  registrarEvento({ evento, resultado: "recusado", detalhe });
}

/**
 * Avisos de pagamento da Cakto (webhook). Cadastre na Cakto: https://SEU_SITE/api/cakto/webhook
 *
 * A Cakto espera resposta 2xx em até 8 segundos e NÃO reenvia sozinha quando a resposta é um
 * erro (só quando não há resposta). Por isso tudo o que é rápido (gravar o pedido, liberar o
 * acesso) acontece antes de responder, e o e-mail sai depois da resposta, pela fila.
 */
export async function POST(request: Request): Promise<Response> {
  const declarado = Number(request.headers.get("content-length") ?? 0);
  if (declarado > TAMANHO_MAXIMO) return responder(413, { ok: false, erro: "Aviso grande demais." });

  const corpoCru = Buffer.from(await request.arrayBuffer());
  if (corpoCru.length > TAMANHO_MAXIMO) return responder(413, { ok: false, erro: "Aviso grande demais." });

  let corpo: unknown;
  try {
    corpo = JSON.parse(corpoCru.toString("utf8"));
  } catch {
    registrarRecusa(null, "Corpo do aviso não é JSON.");
    return responder(400, { ok: false, erro: "JSON inválido." });
  }
  const raiz = typeof corpo === "object" && corpo !== null ? (corpo as Record<string, unknown>) : {};
  const evento = typeof raiz.event === "string" ? raiz.event : null;

  const origem = conferirOrigem({
    corpoCru,
    timestamp: request.headers.get("x-cakto-timestamp"),
    assinatura: request.headers.get("x-cakto-signature"),
    segredoDoCorpo: raiz.secret,
    segredo: segredoDoWebhook(),
    agoraMs: Date.now(),
  });
  if (!origem.ok) {
    registrarRecusa(evento, origem.motivo);
    return responder(401, { ok: false, erro: "Não autorizado." });
  }

  try {
    const { emails } = processarEntrega(lerEntrega(corpo), ofertasAceitas(), new Date(), origem.metodo);
    if (emails > 0) after(enviarEmailsAgora);
  } catch (erro) {
    // Já ficou registrado em eventos_cakto. Responder erro faz a entrega aparecer como falha
    // no histórico da Cakto, de onde dá para reenviar depois de corrigir.
    console.error("[kriazu] Erro ao processar aviso da Cakto:", erro);
    return responder(500, { ok: false, erro: "Erro ao processar o aviso." });
  }
  return responder(200, { ok: true });
}
