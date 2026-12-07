import { NextResponse, type NextRequest } from "next/server";
import { oferta } from "@/conteudo";
import { urlDoSite } from "@/plataforma/acesso";
import {
  callbackDoSegredo,
  idDaOferta,
  montarLinkCheckout,
  PARAMETROS_REPASSADOS,
  segredoDeCompraValido,
} from "@/plataforma/cakto";
import { COOKIE_COMPRA, VALIDADE_COOKIE_COMPRA_S } from "@/plataforma/integracoes";
import { novoToken } from "@/plataforma/tokens";

/**
 * Os botões "Quero me inscrever" passam por aqui. Esta rota:
 * 1. guarda (ou reaproveita) um segredo num cookie httpOnly deste navegador;
 * 2. manda para o checkout da Cakto com ?callback=<hash do segredo> e os parâmetros de
 *    rastreio, cupom e afiliado (utm_*, sck, coupon, affiliate...) que vieram no endereço da página.
 * Depois do pagamento, /obrigado usa o cookie para achar a compra e liberar a senha na hora.
 */
export async function GET(request: NextRequest): Promise<Response> {
  if (!idDaOferta(oferta.linkCheckout)) {
    // Checkout ainda não configurado em src/conteudo.ts: mostra a oferta.
    return NextResponse.redirect(new URL("/#oferta", request.url));
  }

  const atual = request.cookies.get(COOKIE_COMPRA)?.value;
  const segredo = segredoDeCompraValido(atual) ? atual : novoToken();

  // Rastreio, cupom e afiliado: o que veio em /comprar?... e o que estava no endereço da página do botão.
  const repassados = new URLSearchParams();
  const juntar = (parametros: URLSearchParams) => {
    for (const nome of PARAMETROS_REPASSADOS) {
      const valor = parametros.get(nome);
      if (valor && !repassados.has(nome)) repassados.set(nome, valor);
    }
  };
  juntar(request.nextUrl.searchParams);
  const referer = request.headers.get("referer");
  if (referer) {
    try {
      const origem = new URL(referer);
      const nossos = new Set([request.nextUrl.host, new URL(urlDoSite()).host]);
      if (nossos.has(origem.host)) juntar(origem.searchParams);
    } catch {
      // Referer malformado: segue sem ele.
    }
  }

  const resposta = NextResponse.redirect(montarLinkCheckout(oferta.linkCheckout, repassados, callbackDoSegredo(segredo)), 303);
  resposta.cookies.set(COOKIE_COMPRA, segredo, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: VALIDADE_COOKIE_COMPRA_S,
  });
  resposta.headers.set("Cache-Control", "no-store");
  return resposta;
}
