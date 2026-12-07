import { Logo } from "@/components/Logo";
import type { PropsDoMenu } from "./navegacao";
import { MenuPlataformaCelular } from "./ui/MenuPlataforma";

/**
 * Topo do aluno no celular e no tablet (< lg; em lg+ use BarraLateral): uma faixa escura com o
 * logo e um botão Menu (details/summary) que abre os mesmos itens da barra lateral por cima da
 * página. Fica grudado no topo (sticky) enquanto o pai rola. Acima da faixa há 12px da cor do
 * chão, puxados para cima com margem negativa: o pai precisa desse respiro no topo (p-4 basta).
 *
 * `acaoSair` vem por prop porque a Server Action `sair` mora em @/plataforma/acoes/conta, de
 * outro bloco. No layout: <MenuCelular admin={aluno.papel === "admin"} acaoSair={sair} />.
 *
 * Sem "use client" pelo mesmo motivo da BarraLateral: o Logo é desenhado no servidor para o
 * curso não ir para o navegador. A parte interativa fica em ui/MenuPlataforma.
 */
export function MenuCelular({ admin, acaoSair }: PropsDoMenu) {
  return <MenuPlataformaCelular logo={<Logo claro />} admin={admin} acaoSair={acaoSair} />;
}
