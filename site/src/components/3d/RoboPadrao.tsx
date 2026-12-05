"use client";

import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { Contorno } from "./Contorno";
import { useRef, type RefObject } from "react";
import type * as THREE from "three";
import { CORES } from "./cores";

/** Estado que a cena passa para o personagem: no ar (0 a 1) e comemorando (0 a 1). */
export type EstadoPersonagem = { noAr: number; comemorando: number };

/** A roupa do robô em cada jogo do curso. */
export type Acessorio = "chapeu" | "safari" | "capacete" | "faixa";

// Altura do robô em unidades da cena, da sola dos pés ao topo da antena.
const ALTURA_ORIGINAL = 1.93;

const COURO = "#8a5530";
const CAQUI = "#e3cf9a";

/** Fica dentro do grupo da cabeça. A cabeça vai de y 0.02 a 0.52. */
function Chapeu({ tipo, cor }: { tipo: Acessorio; cor: string }) {
  if (tipo === "chapeu") {
    return (
      <group position={[0, 0.52, 0]} rotation={[0, 0, -0.08]}>
        <mesh position={[0, 0.02, 0]} castShadow>
          <cylinderGeometry args={[0.56, 0.56, 0.05, 24]} />
          <meshToonMaterial color={COURO} />
          <Contorno />
        </mesh>
        <mesh position={[0, 0.17, 0]} castShadow>
          <cylinderGeometry args={[0.26, 0.31, 0.28, 20]} />
          <meshToonMaterial color={COURO} />
          <Contorno />
        </mesh>
        <mesh position={[0, 0.08, 0]}>
          <cylinderGeometry args={[0.315, 0.315, 0.07, 20]} />
          <meshToonMaterial color={cor} />
        </mesh>
      </group>
    );
  }

  if (tipo === "safari") {
    return (
      <group position={[0, 0.5, 0]}>
        <mesh position={[0, 0.03, 0]} castShadow>
          <cylinderGeometry args={[0.5, 0.5, 0.04, 24]} />
          <meshToonMaterial color={CAQUI} />
          <Contorno />
        </mesh>
        <mesh position={[0, 0.03, 0]} castShadow>
          <sphereGeometry args={[0.34, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshToonMaterial color={CAQUI} />
          <Contorno />
        </mesh>
        <mesh position={[0, 0.09, 0]}>
          <cylinderGeometry args={[0.335, 0.34, 0.08, 24]} />
          <meshToonMaterial color={cor} />
        </mesh>
      </group>
    );
  }

  if (tipo === "capacete") {
    return (
      <group>
        <RoundedBox args={[0.72, 0.26, 0.58]} radius={0.08} position={[0, 0.5, -0.01]} castShadow>
          <meshToonMaterial color={cor} />
          <Contorno />
        </RoundedBox>
        <mesh position={[0, 0.65, -0.01]}>
          <boxGeometry args={[0.14, 0.05, 0.5]} />
          <meshToonMaterial color={CORES.amarelo} />
        </mesh>
        <mesh position={[0.37, 0.3, 0.12]}>
          <boxGeometry args={[0.04, 0.1, 0.1]} />
          <meshBasicMaterial color={CORES.olho} />
        </mesh>
      </group>
    );
  }

  // faixa de corredor, com as duas pontas soltas atrás da cabeça
  return (
    <group>
      <mesh position={[0, 0.43, 0]}>
        <boxGeometry args={[0.68, 0.09, 0.54]} />
        <meshToonMaterial color={cor} />
        <Contorno />
      </mesh>
      {[-0.07, 0.07].map((x, i) => (
        <mesh key={x} position={[x, 0.38 - i * 0.05, -0.38]} rotation={[0.5 + i * 0.3, 0, x * 3]}>
          <boxGeometry args={[0.08, 0.06, 0.3]} />
          <meshToonMaterial color={cor} />
          <Contorno />
        </mesh>
      ))}
    </group>
  );
}

/** Blaster de laser, na mão do braço direito. */
function Blaster({ cor }: { cor: string }) {
  return (
    <group position={[0, -0.5, 0.12]}>
      <mesh castShadow>
        <boxGeometry args={[0.13, 0.17, 0.46]} />
        <meshToonMaterial color={cor} />
        <Contorno />
      </mesh>
      <mesh position={[0, 0.02, 0.27]}>
        <boxGeometry args={[0.08, 0.08, 0.1]} />
        <meshBasicMaterial color={CORES.olho} />
      </mesh>
      <mesh position={[0, -0.12, -0.08]}>
        <boxGeometry args={[0.08, 0.14, 0.09]} />
        <meshToonMaterial color={CORES.tinta} />
      </mesh>
    </group>
  );
}

/**
 * Robô de demonstração, montado só com blocos.
 * Fica no lugar do personagem enquanto não existe um modelo da Tripo.
 * Nas cenas dos jogos do curso, ele ganha um acessório (chapéu, capacete...) e pode segurar um blaster.
 */
export function RoboPadrao({
  altura,
  estado,
  acessorio,
  corAcessorio = CORES.vermelho,
  blaster = false,
}: {
  altura: number;
  estado?: RefObject<EstadoPersonagem>;
  acessorio?: Acessorio;
  corAcessorio?: string;
  blaster?: boolean;
}) {
  const corpo = useRef<THREE.Group>(null);
  const cabeca = useRef<THREE.Group>(null);
  const bracoEsquerdo = useRef<THREE.Group>(null);
  const bracoDireito = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const noAr = estado?.current?.noAr ?? 0;
    const comemorando = estado?.current?.comemorando ?? 0;

    if (corpo.current) corpo.current.position.y = Math.sin(t * 2.4) * 0.015;
    if (cabeca.current) cabeca.current.rotation.y = Math.sin(t * 0.9) * 0.22;

    const balanco = Math.sin(t * 2.4) * 0.05;
    const abertura = 0.12 + noAr * 1.9 + comemorando * (2.4 + Math.sin(t * 14) * 0.25);
    if (bracoEsquerdo.current) bracoEsquerdo.current.rotation.z = -abertura + balanco;
    if (bracoDireito.current) bracoDireito.current.rotation.z = abertura - balanco;
  });

  return (
    <group scale={altura / ALTURA_ORIGINAL}>
      <group ref={corpo}>
        {/* pernas */}
        {[-0.16, 0.16].map((x) => (
          <RoundedBox
            key={x}
            args={[0.27, 0.52, 0.3]}
            radius={0.05}
            position={[x, 0.26, 0]}
            castShadow
          >
            <meshToonMaterial color={CORES.pernaRobo} />
            <Contorno />
          </RoundedBox>
        ))}

        {/* tronco e núcleo */}
        <RoundedBox args={[0.72, 0.62, 0.4]} radius={0.07} position={[0, 0.83, 0]} castShadow>
          <meshToonMaterial color={CORES.corpoRobo} />
          <Contorno />
        </RoundedBox>
        <mesh position={[0, 0.86, 0.205]}>
          <boxGeometry args={[0.2, 0.2, 0.03]} />
          <meshBasicMaterial color={CORES.amarelo} />
        </mesh>

        {/* braços, presos no ombro para poderem girar */}
        <group ref={bracoEsquerdo} position={[-0.48, 1.08, 0]}>
          <RoundedBox args={[0.2, 0.56, 0.24]} radius={0.05} position={[0, -0.25, 0]} castShadow>
            <meshToonMaterial color={CORES.corpoRobo} />
            <Contorno />
          </RoundedBox>
        </group>
        <group ref={bracoDireito} position={[0.48, 1.08, 0]}>
          <RoundedBox args={[0.2, 0.56, 0.24]} radius={0.05} position={[0, -0.25, 0]} castShadow>
            <meshToonMaterial color={CORES.corpoRobo} />
            <Contorno />
          </RoundedBox>
          {blaster && <Blaster cor={corAcessorio} />}
        </group>

        {/* cabeça com visor e antena */}
        <group ref={cabeca} position={[0, 1.16, 0]}>
          <RoundedBox args={[0.64, 0.5, 0.5]} radius={0.09} position={[0, 0.27, 0]} castShadow>
            <meshToonMaterial color={CORES.corpoRobo} />
            <Contorno />
          </RoundedBox>
          <RoundedBox args={[0.5, 0.22, 0.04]} radius={0.02} position={[0, 0.29, 0.25]}>
            <meshToonMaterial color={CORES.visor} />
          </RoundedBox>
          {[-0.11, 0.11].map((x) => (
            <mesh key={x} position={[x, 0.3, 0.275]}>
              <boxGeometry args={[0.09, 0.07, 0.01]} />
              <meshBasicMaterial color={CORES.olho} />
            </mesh>
          ))}
          {acessorio ? (
            <Chapeu tipo={acessorio} cor={corAcessorio} />
          ) : (
            <>
              <mesh position={[0, 0.59, 0]}>
                <cylinderGeometry args={[0.025, 0.025, 0.14, 8]} />
                <meshToonMaterial color={CORES.tinta} />
              </mesh>
              <mesh position={[0, 0.7, 0]} castShadow>
                <sphereGeometry args={[0.065, 16, 16]} />
                <meshToonMaterial color={CORES.amarelo} />
                <Contorno />
              </mesh>
            </>
          )}
        </group>
      </group>
    </group>
  );
}
