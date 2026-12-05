"use client";

import dynamic from "next/dynamic";

// A apresentação lê o número do slide no endereço e usa o tamanho da tela:
// ela só existe no navegador.
const Apresentacao = dynamic(() => import("./Apresentacao"), {
  ssr: false,
  loading: () => <div className="fixed inset-0 bg-sombra-estudio" />,
});

export function ApresentacaoCarregador() {
  return <Apresentacao />;
}
