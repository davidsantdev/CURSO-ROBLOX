import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import { site } from "@/conteudo";
import { urlDoSite } from "@/plataforma/acesso";
import "./globals.css";

// Archivo com o eixo de largura: títulos largos e texto em largura normal.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

// Só para os trechos de código.
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  // Endereço público (URL_DO_SITE): deixa absolutos os links da imagem de compartilhamento.
  metadataBase: new URL(urlDoSite()),
  title: `${site.titulo} | ${site.marca}`,
  description: site.descricao,
  openGraph: {
    title: site.titulo,
    description: site.descricao,
    siteName: site.marca,
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#e6e9ef",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${archivo.variable} ${plexMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
