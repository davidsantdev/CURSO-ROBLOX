import type { NomeIcone } from "./Icones";

/** Um item do menu da plataforma. */
export type ItemNavegacao = {
  rotulo: string;
  href: string;
  icone: NomeIcone;
  /** Começos de outras rotas que também acendem este item (a página da aula acende "Trilha"). */
  tambem?: string[];
};

/** Menu principal do aluno, na ordem em que aparece. */
export const NAVEGACAO: ItemNavegacao[] = [
  { rotulo: "Início", href: "/painel", icone: "casa" },
  { rotulo: "Trilha", href: "/painel/trilha", icone: "trilha", tambem: ["/painel/aulas", "/painel/quiz"] },
  { rotulo: "Tarefas", href: "/painel/tarefas", icone: "tarefas" },
  { rotulo: "Desempenho", href: "/painel/desempenho", icone: "grafico" },
  { rotulo: "Conquistas", href: "/painel/conquistas", icone: "trofeu", tambem: ["/painel/certificado"] },
  { rotulo: "Ajuda", href: "/painel/ajuda", icone: "ajuda" },
];

/** Rodapé do menu. Sair não entra aqui: é um formulário com a Server Action, não um link. */
export const ITEM_PERFIL: ItemNavegacao = { rotulo: "Perfil", href: "/painel/perfil", icone: "perfil" };
export const ITEM_ADMIN: ItemNavegacao = { rotulo: "Admin", href: "/admin", icone: "admin" };

/**
 * Props de BarraLateral e MenuCelular.
 * `acaoSair` vem por prop porque a Server Action `sair` (@/plataforma/acoes/conta) é de outro
 * bloco: o layout passa `acaoSair={sair}`. Precisa ser uma Server Action ("use server"), já que
 * o menu é um Client Component e funções comuns não atravessam essa fronteira.
 */
export type PropsDoMenu = {
  /** Mostra o item Admin no rodapé. */
  admin: boolean;
  acaoSair: (formData: FormData) => void | Promise<void>;
};

/**
 * Onde o aluno está em relação ao item: "pagina" no próprio endereço, "secao" numa página
 * dentro dele (ou numa rota de `tambem`), null fora dele.
 */
export function estadoDoItem(caminho: string, item: ItemNavegacao): "pagina" | "secao" | null {
  if (caminho === item.href) return "pagina";
  // Toda rota do aluno começa com /painel: o Início só acende nele mesmo.
  if (item.href === "/painel") return null;
  const dentro = [item.href, ...(item.tambem ?? [])].some(
    (inicio) => caminho === inicio || caminho.startsWith(`${inicio}/`),
  );
  return dentro ? "secao" : null;
}
