import { Logo } from "@/components/Logo";
import type { PropsDoMenu } from "./navegacao";
import { MenuPlataformaLateral } from "./ui/MenuPlataforma";

/**
 * Barra lateral escura do aluno: logo, menu com ícones e, no rodapé, Perfil, Admin (só para
 * administradores) e Sair. Aparece só em lg+ (abaixo disso, use MenuCelular; os dois podem ficar
 * lado a lado no layout). Fica grudada na tela (sticky, top-4, altura da tela menos 2rem) e o
 * item da página atual vira um tijolo amarelo com aria-current="page", via usePathname.
 *
 * `acaoSair` vem por prop porque a Server Action `sair` mora em @/plataforma/acoes/conta, de
 * outro bloco. No layout: <BarraLateral admin={aluno.papel === "admin"} acaoSair={sair} />.
 *
 * Por que este arquivo não tem "use client": o Logo lê @/conteudo, que importa o curso inteiro.
 * Num Client Component, isso mandaria todas as aulas e quizzes (com as respostas) para o
 * navegador em cada página. Aqui o Logo é desenhado no servidor e só a parte que reage à rota
 * (ui/MenuPlataforma) é Client.
 */
export function BarraLateral({ admin, acaoSair }: PropsDoMenu) {
  return <MenuPlataformaLateral logo={<Logo claro />} admin={admin} acaoSair={acaoSair} />;
}
