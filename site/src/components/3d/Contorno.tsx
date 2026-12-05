"use client";

import { Outlines } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { CORES } from "./cores";

/**
 * Contorno de tinta em volta de uma peça, com espessura em pixels da tela.
 *
 * Atenção: no Outlines do drei, a opção `screenspace` mede em unidades do mundo 3D
 * (o nome engana). Sem ela, a espessura é em pixels do desenho, por isso multiplicamos
 * pela densidade de pixels. Ler o tamanho da tela aqui faz o contorno se atualizar
 * quando a janela muda de tamanho.
 */
export function Contorno({ espessura = 2 }: { espessura?: number }) {
  useThree((estado) => estado.size);
  const densidade = useThree((estado) => estado.viewport.dpr);
  return <Outlines thickness={espessura * densidade} color={CORES.tinta} />;
}
