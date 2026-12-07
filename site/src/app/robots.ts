import type { MetadataRoute } from "next";
import { urlDoSite } from "@/plataforma/acesso";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Área do aluno, admin e passos da compra: nada disso serve para busca.
      disallow: ["/painel", "/admin", "/entrar", "/convite", "/obrigado", "/comprar", "/api", "/apresentacao"],
    },
    sitemap: `${urlDoSite()}/sitemap.xml`,
  };
}
