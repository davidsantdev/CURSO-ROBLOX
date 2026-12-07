import type { ReactNode } from "react";

/**
 * Ícones da plataforma: traço de 2,25 em currentColor, cantos e pontas arredondados, grade de 24.
 * A cor vem do texto em volta (text-*) e o tamanho de uma classe size-* (sem ela, 20 px).
 */
export type NomeIcone =
  | "casa"
  | "trilha"
  | "tarefas"
  | "grafico"
  | "trofeu"
  | "ajuda"
  | "perfil"
  | "sair"
  | "sino"
  | "busca"
  | "fogo"
  | "relogio"
  | "livro"
  | "play"
  | "cadeado"
  | "check"
  | "seta"
  | "calendario"
  | "estrela"
  | "bandeira"
  | "martelo"
  | "foguete"
  | "cerebro"
  | "mao"
  | "medalha"
  | "coroa"
  | "alvo"
  | "admin"
  | "mensagem"
  | "certificado"
  | "raio";

/** Ícones de interface usados pelo próprio kit (menu do celular e botão de copiar). */
export type NomeIconeExtra = "menu" | "fechar" | "copiar";

const DESENHOS: Record<NomeIcone | NomeIconeExtra, ReactNode> = {
  casa: (
    <>
      <path d="M3 10.75 12 3.5l9 7.25" />
      <path d="M5.25 9v10a1.5 1.5 0 0 0 1.5 1.5h10.5a1.5 1.5 0 0 0 1.5-1.5V9" />
      <path d="M9.75 20.5v-4.75a2.25 2.25 0 0 1 4.5 0v4.75" />
    </>
  ),
  trilha: (
    <>
      <circle cx="6" cy="18.5" r="2.5" />
      <path d="M8.5 18.5h8.25a3.25 3.25 0 0 0 0-6.5H7.25a3.25 3.25 0 0 1 0-6.5h8.25" />
      <circle cx="18" cy="5.5" r="2.5" />
    </>
  ),
  tarefas: (
    <>
      <path d="M15.5 4.5h1.25A2.25 2.25 0 0 1 19 6.75v12A2.25 2.25 0 0 1 16.75 21h-9.5A2.25 2.25 0 0 1 5 18.75v-12A2.25 2.25 0 0 1 7.25 4.5H8.5" />
      <rect x="8.5" y="2.75" width="7" height="3.75" rx="1.25" />
      <path d="m9 13.5 2.25 2.25 4-4.5" />
    </>
  ),
  grafico: (
    <>
      <path d="M3.5 3.5v15.25c0 .97.78 1.75 1.75 1.75H20.5" />
      <path d="M8.5 16.5v-4" />
      <path d="M12.75 16.5V7.75" />
      <path d="M17 16.5V11" />
    </>
  ),
  trofeu: (
    <>
      <path d="M7.25 3.5h9.5V9a4.75 4.75 0 0 1-9.5 0z" />
      <path d="M7.25 5.5H5.5a2.25 2.25 0 0 0 0 4.5h1.9" />
      <path d="M16.75 5.5h1.75a2.25 2.25 0 0 1 0 4.5h-1.9" />
      <path d="M12 13.75v3.25" />
      <path d="M8.25 20.75v-1.25a2.5 2.5 0 0 1 2.5-2.5h2.5a2.5 2.5 0 0 1 2.5 2.5v1.25z" />
    </>
  ),
  ajuda: (
    <>
      <circle cx="12" cy="12" r="9.25" />
      <path d="M9.25 9.5a2.75 2.75 0 1 1 3.91 2.49c-.7.32-1.16 1-1.16 1.76v.5" />
      <path d="M12 17.5h.01" />
    </>
  ),
  perfil: (
    <>
      <circle cx="12" cy="7.5" r="3.75" />
      <path d="M4.5 20.5V20a5.5 5.5 0 0 1 5.5-5.5h4a5.5 5.5 0 0 1 5.5 5.5v.5" />
    </>
  ),
  sair: (
    <>
      <path d="M9.5 20.5H6.25A2.25 2.25 0 0 1 4 18.25V5.75A2.25 2.25 0 0 1 6.25 3.5H9.5" />
      <path d="m15.5 16.5 4.5-4.5-4.5-4.5" />
      <path d="M20 12H9.5" />
    </>
  ),
  sino: (
    <>
      <path d="M6.25 9.75a5.75 5.75 0 0 1 11.5 0c0 4.5 1.25 6.25 2.5 7.25H3.75c1.25-1 2.5-2.75 2.5-7.25z" />
      <path d="M10 20.25a2.25 2.25 0 0 0 4 0" />
    </>
  ),
  busca: (
    <>
      <circle cx="10.75" cy="10.75" r="6.75" />
      <path d="m20.25 20.25-4.75-4.75" />
    </>
  ),
  fogo: (
    <>
      <path d="M12.5 2.75c.5 3 3 5 4.5 6.5 1.3 1.5 2 3.25 2 5.25a7 7 0 0 1-14 0c0-2.5 1-4.5 2.75-6 .15 1.75 1 3 2.5 3.25-.75-3.25.5-6.5 2.25-9z" />
      <path d="M12 21.5a2.75 2.75 0 0 1-2.75-2.75c0-1.6 1.4-2.65 2.75-4.25 1.35 1.6 2.75 2.65 2.75 4.25A2.75 2.75 0 0 1 12 21.5z" />
    </>
  ),
  relogio: (
    <>
      <circle cx="12" cy="12" r="9.25" />
      <path d="M12 7.25V12l3.25 2.25" />
    </>
  ),
  livro: (
    <>
      <path d="M12 6.75C10.4 5.15 7.9 4.5 3.75 4.5v14c4.15 0 6.65.65 8.25 2.25 1.6-1.6 4.1-2.25 8.25-2.25v-14c-4.15 0-6.65.65-8.25 2.25z" />
      <path d="M12 6.75v14" />
    </>
  ),
  play: <path d="M7.5 5.6v12.8a1.25 1.25 0 0 0 1.9 1.07l10.4-6.4a1.25 1.25 0 0 0 0-2.14L9.4 4.53A1.25 1.25 0 0 0 7.5 5.6z" />,
  cadeado: (
    <>
      <rect x="4.5" y="10.5" width="15" height="10.75" rx="2.5" />
      <path d="M8 10.5V7.75a4 4 0 0 1 8 0v2.75" />
      <path d="M12 14.75v2.5" />
    </>
  ),
  check: <path d="m4.75 12.75 4.5 4.5 10-10.5" />,
  seta: (
    <>
      <path d="M4.5 12h15" />
      <path d="m13.25 5.75 6.25 6.25-6.25 6.25" />
    </>
  ),
  calendario: (
    <>
      <rect x="3.5" y="5" width="17" height="15.75" rx="2.75" />
      <path d="M3.5 10h17" />
      <path d="M8 3v4" />
      <path d="M16 3v4" />
      <path d="M8 15h.01M12 15h.01M16 15h.01" />
    </>
  ),
  estrela: (
    <path d="M12 2.85 14.53 9.12l6.74.47-5.18 4.34 1.64 6.56L12 16.9l-5.73 3.59 1.64-6.56-5.18-4.34 6.74-.47z" />
  ),
  bandeira: (
    <>
      <path d="M5 21.25V4" />
      <path d="M5 4.25C6.25 3.4 7.6 3 9.1 3c3.05 0 4.55 2 7.6 2 1.25 0 2.3-.3 3.05-.75v9.5c-.75.45-1.8.75-3.05.75-3.05 0-4.55-2-7.6-2-1.5 0-2.85.4-4.1 1.25" />
    </>
  ),
  martelo: (
    <>
      <rect x="8" y="6" width="13" height="7" rx="2" transform="rotate(45 14.5 9.5)" />
      <path d="m12 12-7.75 7.75" />
    </>
  ),
  foguete: (
    <>
      <path d="M12 2.5c3 2 4.5 5.25 4.5 9.25v5.75h-9v-5.75c0-4 1.5-7.25 4.5-9.25z" />
      <circle cx="12" cy="10" r="2" />
      <path d="M7.5 12.75 4.5 15.5v4l3-1.75" />
      <path d="m16.5 12.75 3 2.75v4l-3-1.75" />
      <path d="m10.25 20.25 1.75 2 1.75-2" />
    </>
  ),
  cerebro: (
    <>
      <path d="M12 5.25a3 3 0 0 0-5.65-1.4A3.25 3.25 0 0 0 3.6 9.1a3.5 3.5 0 0 0 .4 5.95 3.25 3.25 0 0 0 3.35 4.4A3 3 0 0 0 12 19.5z" />
      <path d="M12 5.25a3 3 0 0 1 5.65-1.4 3.25 3.25 0 0 1 2.75 5.25 3.5 3.5 0 0 1-.4 5.95 3.25 3.25 0 0 1-3.35 4.4A3 3 0 0 1 12 19.5z" />
      <path d="M8.5 9.75a2.25 2.25 0 0 1 3.5 0M12 14.25a2.25 2.25 0 0 1 3.5 0" />
    </>
  ),
  mao: (
    <>
      <path d="M17.75 11.5V6a1.75 1.75 0 0 0-3.5 0v4.5" />
      <path d="M14.25 10V4.5a1.75 1.75 0 0 0-3.5 0V10" />
      <path d="M10.75 10.5v-4a1.75 1.75 0 0 0-3.5 0v8.75" />
      <path d="M17.75 8.5a1.75 1.75 0 0 1 3.5 0v5.25a7.75 7.75 0 0 1-7.75 7.75h-1.7c-2.55 0-4.15-.8-5.55-2.2l-3.1-3.1a1.75 1.75 0 0 1 2.47-2.47l1.68 1.68" />
    </>
  ),
  medalha: (
    <>
      <path d="M8.75 10.75 6 3.5h4.25L12 7.25l1.75-3.75H18l-2.75 7.25" />
      <circle cx="12" cy="15.25" r="5.5" />
      <path d="m12 12.75.8 1.6 1.7.25-1.25 1.2.3 1.7-1.55-.8-1.55.8.3-1.7-1.25-1.2 1.7-.25z" />
    </>
  ),
  coroa: (
    <>
      <path d="M5 17.25 3.25 7.75l5.25 4L12 4.75l3.5 7 5.25-4L19 17.25z" />
      <path d="M5.5 20.75h13" />
    </>
  ),
  alvo: (
    <>
      <circle cx="12" cy="12" r="9.25" />
      <circle cx="12" cy="12" r="5.5" />
      <circle cx="12" cy="12" r="1.75" />
    </>
  ),
  admin: (
    <>
      <path d="M12 21.25c-4.25-1.6-7.25-4.85-7.25-9.25V5.85L12 2.75l7.25 3.1V12c0 4.4-3 7.65-7.25 9.25z" />
      <path d="m9 12 2.25 2.25 4-4.25" />
    </>
  ),
  mensagem: (
    <>
      <path d="M20.25 14.25a2.5 2.5 0 0 1-2.5 2.5h-9l-5 4V6.25a2.5 2.5 0 0 1 2.5-2.5h11.5a2.5 2.5 0 0 1 2.5 2.5z" />
      <path d="M8 8.75h8" />
      <path d="M8 12.25h5" />
    </>
  ),
  certificado: (
    <>
      <path d="M13.5 20.5H6.25A2.25 2.25 0 0 1 4 18.25V5.75A2.25 2.25 0 0 1 6.25 3.5h11.5A2.25 2.25 0 0 1 20 5.75v3" />
      <path d="M8 8h8" />
      <path d="M8 11.5h4.5" />
      <circle cx="17.25" cy="14.25" r="3" />
      <path d="m15.5 16.75-.75 4.5 2.5-1.25 2.5 1.25-.75-4.5" />
    </>
  ),
  raio: <path d="M13.25 2.75 4.75 13.25h6.5l-.75 8 8.75-10.5h-6.5z" />,
  menu: (
    <>
      <path d="M4 6.5h16" />
      <path d="M4 12h16" />
      <path d="M4 17.5h16" />
    </>
  ),
  fechar: (
    <>
      <path d="m6 6 12 12" />
      <path d="M18 6 6 18" />
    </>
  ),
  copiar: (
    <>
      <rect x="8.5" y="8.5" width="12" height="12" rx="2.5" />
      <path d="M15.5 5.25v-.5A1.75 1.75 0 0 0 13.75 3h-9A1.75 1.75 0 0 0 3 4.75v9c0 .97.78 1.75 1.75 1.75h.5" />
    </>
  ),
};

/**
 * Desenha um ícone. É decorativo (aria-hidden): o texto ao lado, ou um rótulo no botão, diz o que ele significa.
 * Também aceita os nomes de NomeIconeExtra, que o kit usa por dentro.
 */
export function Icone({ nome, className }: { nome: NomeIcone | NomeIconeExtra; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      // Tamanho de reserva: uma classe size-* no className passa por cima (CSS vence o atributo).
      // Sem isso, um className só de cor deixaria o SVG da largura do contêiner.
      width={20}
      height={20}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={`shrink-0 ${className ?? ""}`}
    >
      {DESENHOS[nome]}
    </svg>
  );
}
