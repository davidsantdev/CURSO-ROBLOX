import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Igual a NOME_COOKIE em src/plataforma/sessao.ts. Não importamos de lá porque
// sessao.ts abre o banco, e o proxy roda em toda requisição: aqui nunca há banco.
const NOME_COOKIE = "kriazu_sessao";

/**
 * Checagem rápida e otimista: quem abre o painel ou o admin sem o cookie de
 * sessão vai direto para /entrar, levando o caminho em ?de= para voltar depois.
 * A checagem de verdade (sessão válida, acesso ativo, papel) fica no DAL.
 */
export function proxy(request: NextRequest) {
  // Só páginas abertas (GET/HEAD). Server Actions (POST) seguem: cada uma chama
  // exigirAluno/exigirAdmin, que redireciona do jeito que o Next espera.
  const abrindoPagina = request.method === "GET" || request.method === "HEAD";
  if (!abrindoPagina || request.cookies.get(NOME_COOKIE)?.value) {
    return NextResponse.next();
  }

  const { pathname, search } = request.nextUrl;
  const entrar = new URL("/entrar", request.url);
  entrar.searchParams.set("de", pathname + search);
  return NextResponse.redirect(entrar);
}

export const config = {
  matcher: ["/painel/:path*", "/admin/:path*"],
};
