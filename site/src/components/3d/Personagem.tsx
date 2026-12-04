"use client";

import { Component, Suspense, type ReactNode, type RefObject } from "react";
import { modelo3D } from "@/conteudo";
import { ModeloGLB } from "./ModeloGLB";
import { RoboPadrao, type EstadoPersonagem } from "./RoboPadrao";

/** Se o modelo 3D não carregar (arquivo errado ou ausente), mostra o robô no lugar. */
class SeFalhar extends Component<{ reserva: ReactNode; children: ReactNode }, { falhou: boolean }> {
  state = { falhou: false };

  static getDerivedStateFromError() {
    return { falhou: true };
  }

  componentDidCatch(erro: unknown) {
    console.warn(
      "Não foi possível carregar o modelo 3D definido em src/conteudo.ts. Usando o robô de demonstração.",
      erro,
    );
  }

  render() {
    return this.state.falhou ? this.props.reserva : this.props.children;
  }
}

/** O personagem do site: o modelo da Tripo, se houver, ou o robô de demonstração. */
export function Personagem({
  altura,
  estado,
}: {
  altura: number;
  estado?: RefObject<EstadoPersonagem>;
}) {
  const robo = <RoboPadrao altura={altura} estado={estado} />;
  if (!modelo3D.url) return robo;

  return (
    <SeFalhar reserva={robo}>
      <Suspense fallback={robo}>
        <ModeloGLB url={modelo3D.url} altura={altura} />
      </Suspense>
    </SeFalhar>
  );
}
