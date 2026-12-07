import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { oferta, site } from "@/conteudo";

// Imagem que aparece quando o link do site é compartilhado (WhatsApp, Instagram, Facebook).
export const alt = `${site.marca}: ${site.titulo}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const TINTA = "#151936";
const TIJOLOS = ["#ffc93c", "#2f6bff", "#f2553d", "#1fa971"];

export default async function ImagemCompartilhamento() {
  // A fonte da marca (a imagem é gerada uma vez, no build).
  const [forte, media] = await Promise.all(
    ["Archivo-800.ttf", "Archivo-500.ttf"].map((arquivo) => readFile(join(process.cwd(), "assets", "fontes", arquivo))),
  );
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#e6e9ef",
          padding: 56,
          fontFamily: "Archivo",
          color: TINTA,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ display: "flex", gap: 8 }}>
            {TIJOLOS.map((cor) => (
              <div key={cor} style={{ width: 34, height: 34, borderRadius: 8, border: `5px solid ${TINTA}`, background: cor }} />
            ))}
          </div>
          <div style={{ fontSize: 46, fontWeight: 800, letterSpacing: 1 }}>{site.marca}</div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            background: "#ffffff",
            border: `6px solid ${TINTA}`,
            borderRadius: 24,
            boxShadow: `12px 12px 0 ${TINTA}`,
            padding: "40px 48px",
          }}
        >
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05 }}>{site.titulo}</div>
          <div style={{ marginTop: 20, fontSize: 30, fontWeight: 500, color: "#474e6e", lineHeight: 1.3 }}>
            Você descreve a ideia, a IA ajuda a construir e você entende cada linha.
          </div>
        </div>

        <div style={{ display: "flex", gap: 16 }}>
          {["Comece sem saber programar", `Garantia de ${oferta.garantiaDias} dias`].map((texto, i) => (
            <div
              key={texto}
              style={{
                display: "flex",
                fontSize: 28,
                fontWeight: 800,
                padding: "12px 24px",
                borderRadius: 999,
                border: `5px solid ${TINTA}`,
                background: i === 0 ? "#ffc93c" : "#d5f3e5",
              }}
            >
              {texto}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Archivo", data: forte, weight: 800, style: "normal" },
        { name: "Archivo", data: media, weight: 500, style: "normal" },
      ],
    },
  );
}
