// Integração com a Cakto (checkout e avisos de pagamento): funções puras, sem banco.
// Roda no Next e direto no Node (testes): só imports nativos do Node.
//
// Documentação seguida: https://docs.cakto.com.br/conceitos/webhooks.md
// e https://docs.cakto.com.br/conceitos/redirect-pos-pagamento.md
import { createHash, createHmac, timingSafeEqual } from "node:crypto";

/** Diferença máxima entre o relógio da Cakto (X-Cakto-Timestamp) e o nosso. */
export const TOLERANCIA_ASSINATURA_S = 5 * 60;

/** Domínio do checkout hospedado da Cakto. */
export const DOMINIO_CHECKOUT = "pay.cakto.com.br";

// O token de retorno (?callback=) aceita letras, números e . _ ~ - até 255 caracteres.
const FORMATO_CALLBACK = /^[A-Za-z0-9._~-]{1,255}$/;

/** Compara dois textos em tempo constante: o tempo da resposta não revela quantos caracteres batem. */
function iguais(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  return bufA.length === bufB.length && timingSafeEqual(bufA, bufB);
}

export type Origem = { ok: true; metodo: "assinatura" | "segredo" } | { ok: false; motivo: string };

/**
 * Confere se o aviso veio mesmo da Cakto. As duas formas usam o segredo do webhook:
 * - com o cabeçalho X-Cakto-Signature (o jeito recomendado): HMAC-SHA256 de
 *   "{timestamp}.{corpo cru}", e o timestamp com no máximo 5 minutos de diferença;
 * - sem ele: o campo `secret` do corpo tem que ser igual ao segredo.
 * Se o cabeçalho vier e não bater, recusa, mesmo que o `secret` do corpo esteja certo:
 * corpo alterado no caminho também invalida a assinatura.
 */
export function conferirOrigem(dados: {
  corpoCru: Buffer;
  timestamp: string | null;
  assinatura: string | null;
  segredoDoCorpo: unknown;
  segredo: string;
  agoraMs: number;
}): Origem {
  const segredo = dados.segredo;
  if (!segredo) return { ok: false, motivo: "O segredo do webhook (CAKTO_WEBHOOK_SECRET) não está configurado." };

  if (dados.assinatura) {
    const timestamp = dados.timestamp?.trim() ?? "";
    if (!/^\d{1,12}$/.test(timestamp)) return { ok: false, motivo: "Aviso sem horário de envio válido." };
    if (Math.abs(dados.agoraMs / 1000 - Number(timestamp)) > TOLERANCIA_ASSINATURA_S) {
      return { ok: false, motivo: "Aviso com horário fora da tolerância de 5 minutos (reenvio antigo ou relógio errado)." };
    }
    const esperado = createHmac("sha256", segredo).update(`${timestamp}.`).update(dados.corpoCru).digest("hex");
    // O cabeçalho pode trazer mais de uma versão ("v1=...,v2=..."): vale a v1, que é a que conhecemos.
    const confere = dados.assinatura
      .split(",")
      .map((parte) => parte.trim())
      .filter((parte) => parte.startsWith("v1="))
      .some((parte) => iguais(parte, `v1=${esperado}`));
    return confere ? { ok: true, metodo: "assinatura" } : { ok: false, motivo: "Assinatura do aviso não confere." };
  }

  if (typeof dados.segredoDoCorpo === "string" && iguais(dados.segredoDoCorpo, segredo)) {
    return { ok: true, metodo: "segredo" };
  }
  return { ok: false, motivo: "Segredo do aviso não confere." };
}

/** Um pedido da Cakto, só com o que a plataforma usa. */
export type PedidoCakto = {
  id: string;
  refId: string | null;
  status: string;
  ofertaTipo: string | null;
  email: string;
  nome: string | null;
  telefone: string | null;
  produtoId: string | null;
  produtoIdCurto: string | null;
  produtoNome: string | null;
  ofertaId: string | null;
  /** Valor cobrado, em centavos. */
  valorCentavos: number | null;
  moeda: string | null;
  metodo: string | null;
  callback: string | null;
  criadoEm: string | null;
  pagoEm: string | null;
  /** Só no Parcelamento Inteligente: motivo do cancelamento do plano. */
  motivoCancelamentoParcelas: string | null;
};

export type Entrega =
  | { tipo: "pedidos"; evento: string; pedidos: PedidoCakto[] }
  | { tipo: "abandono"; evento: string; email: string | null; ofertaId: string | null; produtoId: string | null }
  | { tipo: "invalida"; motivo: string };

function objeto(valor: unknown): Record<string, unknown> | null {
  return typeof valor === "object" && valor !== null && !Array.isArray(valor) ? (valor as Record<string, unknown>) : null;
}

/** Texto aparado, ou null se vier vazio ou em outro formato. Corta textos longos demais. */
function texto(valor: unknown, maximo = 300): string | null {
  if (typeof valor === "number" && Number.isFinite(valor)) return String(valor);
  if (typeof valor !== "string") return null;
  const limpo = valor.replace(/\p{Cc}/gu, " ").trim();
  return limpo ? limpo.slice(0, maximo) : null;
}

function centavos(valor: unknown): number | null {
  const numero = typeof valor === "string" ? Number(valor) : valor;
  return typeof numero === "number" && Number.isFinite(numero) ? Math.round(numero * 100) : null;
}

function lerPedido(dados: unknown): PedidoCakto | null {
  const d = objeto(dados);
  if (!d) return null;
  const id = texto(d.id, 100);
  const status = texto(d.status, 60);
  const cliente = objeto(d.customer);
  const email = texto(cliente?.email, 254);
  if (!id || !status || !email) return null;
  const produto = objeto(d.product);
  const oferta = objeto(d.offer);
  const parcelas = objeto(d.smart_installment);
  // O token de retorno vem em `callback`; o `sck` leva uma cópia (ver montarLinkCheckout).
  const callback = [texto(d.callback, 255), texto(d.sck, 255)].find(
    (valor): valor is string => valor !== null && FORMATO_CALLBACK.test(valor),
  );
  return {
    id,
    refId: texto(d.refId, 40),
    status,
    ofertaTipo: texto(d.offer_type, 30),
    email,
    nome: texto(cliente?.name, 120),
    telefone: texto(cliente?.phone, 30),
    produtoId: texto(produto?.id, 100),
    produtoIdCurto: texto(produto?.short_id, 40),
    produtoNome: texto(produto?.name, 200),
    ofertaId: texto(oferta?.id, 100),
    valorCentavos: centavos(d.amount),
    moeda: texto(d.currency, 10),
    metodo: texto(d.paymentMethodName, 60) ?? texto(d.paymentMethod, 60),
    callback: callback ?? null,
    criadoEm: texto(d.createdAt, 40),
    pagoEm: texto(d.paidAt, 40),
    motivoCancelamentoParcelas: texto(parcelas?.canceled_reason, 60),
  };
}

/**
 * Lê o corpo do aviso ({ secret, event, data }). `data` é um pedido, uma lista de pedidos
 * (webhook V2: principal, order bump e upsell juntos) ou, no abandono de checkout, um objeto
 * de outra forma, sem id nem status.
 */
export function lerEntrega(corpo: unknown): Entrega {
  const raiz = objeto(corpo);
  const evento = texto(raiz?.event, 80);
  if (!raiz || !evento) return { tipo: "invalida", motivo: "Aviso sem o campo event." };

  if (evento === "checkout_abandonment") {
    const dados = objeto(Array.isArray(raiz.data) ? raiz.data[0] : raiz.data);
    return {
      tipo: "abandono",
      evento,
      email: texto(dados?.customerEmail, 254),
      ofertaId: texto(objeto(dados?.offer)?.id, 100),
      produtoId: texto(objeto(dados?.product)?.id, 100),
    };
  }

  const lista = Array.isArray(raiz.data) ? raiz.data : [raiz.data];
  const pedidos = lista.map(lerPedido).filter((p): p is PedidoCakto => p !== null);
  if (pedidos.length === 0) return { tipo: "invalida", motivo: `Aviso "${evento}" sem pedido válido (id, status e e-mail).` };
  return { tipo: "pedidos", evento, pedidos };
}

/** Id da oferta a partir do link do checkout (https://pay.cakto.com.br/{id_da_oferta}), ou null. */
export function idDaOferta(link: string): string | null {
  try {
    const url = new URL(link);
    if (url.hostname !== DOMINIO_CHECKOUT) return null;
    const id = url.pathname.split("/").filter(Boolean)[0];
    return id && /^[A-Za-z0-9_-]{3,64}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

/**
 * O pedido é do curso? Vale se a oferta for uma das do curso (tiradas dos links de checkout)
 * ou se o produto estiver em CAKTO_PRODUTOS. Isso deixa de fora order bumps, upsells de outros
 * produtos e o evento de teste da Cakto, que traz um produto de exemplo.
 */
export function pedidoDoCurso(pedido: PedidoCakto, aceitos: { ofertas: string[]; produtos: string[] }): boolean {
  if (pedido.ofertaId && aceitos.ofertas.includes(pedido.ofertaId)) return true;
  return [pedido.produtoId, pedido.produtoIdCurto].some((id) => id !== null && aceitos.produtos.includes(id));
}

/** Lista de ids separados por vírgula (variável de ambiente), sem espaços nem vazios. */
export function listaDeIds(valor: string | undefined): string[] {
  return (valor ?? "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
}

/** O que o aviso pede para a plataforma fazer com o acesso de quem comprou. */
export type Acao = "liberar" | "retirar" | "suspender" | "retomar" | "registrar";

/**
 * Traduz o evento da Cakto numa ação sobre o acesso:
 * - compra aprovada libera;
 * - reembolso e chargeback (inclusive pré-chargeback e MED do Pix) retiram;
 * - parcela atrasada do Parcelamento Inteligente suspende, e a regularização devolve
 *   (é o que a Cakto faz com a área de membros dela);
 * - o resto (Pix gerado, recusa, pedido de reembolso ainda em aberto...) só atualiza o pedido.
 * Eventos de assinatura só são registrados: o curso é venda única.
 */
export function acaoDoEvento(evento: string, pedido: PedidoCakto): Acao {
  switch (evento) {
    case "purchase_approved":
      return pedido.status === "paid" ? "liberar" : "registrar";
    case "refund":
    case "chargeback":
      return "retirar";
    case "smart_installment_late":
      return "suspender";
    case "smart_installment_late_recovered":
      return "retomar";
    case "smart_installment_canceled":
      return pedido.motivoCancelamentoParcelas === "refund" || pedido.motivoCancelamentoParcelas === "chargeback"
        ? "retirar"
        : "registrar";
    default:
      return "registrar";
  }
}

// ---------------------------------------------------------------------------
// Retorno depois do pagamento
//
// Quem clica em "Quero me inscrever" passa por /comprar, que guarda um segredo num cookie
// httpOnly e manda para o checkout com ?callback=<hash do segredo>. A Cakto devolve esse
// callback no aviso de pagamento; a página /obrigado calcula o hash do cookie e acha o pedido.
// O callback passa por URLs (checkout, pixels, histórico), por isso ele nunca é a chave: só
// quem tem o segredo do cookie (o navegador que fez a compra) chega ao pedido.
// ---------------------------------------------------------------------------

const FORMATO_SEGREDO_COMPRA = /^[A-Za-z0-9_-]{43}$/;

/** O segredo do cookie tem o formato de um token nosso (32 bytes em base64url)? */
export function segredoDeCompraValido(segredo: string | undefined | null): segredo is string {
  return typeof segredo === "string" && FORMATO_SEGREDO_COMPRA.test(segredo);
}

/** O callback mandado para a Cakto: sha256 do segredo do cookie, em base64url (43 caracteres). */
export function callbackDoSegredo(segredo: string): string {
  return createHash("sha256").update(`kriazu-compra:${segredo}`).digest("base64url");
}

/**
 * Parâmetros que seguem do endereço da página de vendas para o checkout: rastreio de campanha
 * (utm_*, sck, src, fbclid), cupom (?coupon=) e código de afiliado (?affiliate=).
 */
export const PARAMETROS_REPASSADOS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "sck",
  "src",
  "fbclid",
  "coupon",
  "affiliate",
] as const;

/**
 * Monta o link do checkout: o link da oferta, os parâmetros repassados da página (sem
 * sobrescrever os que o link já tem) e o callback. O `sck` (rastreio que a Cakto grava no
 * pedido e devolve no aviso) leva uma cópia do callback quando a campanha não usa o seu:
 * se um dia o callback não vier, a compra ainda é reconhecida.
 */
export function montarLinkCheckout(
  linkDaOferta: string,
  repassados: URLSearchParams,
  callback: string | null,
): string {
  const url = new URL(linkDaOferta);
  for (const nome of PARAMETROS_REPASSADOS) {
    const valor = repassados.get(nome)?.trim();
    if (valor && !url.searchParams.has(nome)) url.searchParams.set(nome, valor.slice(0, 200));
  }
  if (callback) {
    url.searchParams.set("callback", callback);
    if (!url.searchParams.has("sck")) url.searchParams.set("sck", callback);
  }
  return url.toString();
}
