"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { Projeto } from "@/conteudo";
import { Contorno } from "./Contorno";
import { CORES } from "./cores";
import { KITS, type Peca } from "./kits";
import { RoboPadrao } from "./RoboPadrao";
import { useVisivel } from "./useVisivel";

const LARGURA = 7;
const PROFUNDIDADE = 5;

const DIRECAO_CAMERA = new THREE.Vector3(0.62, 0.5, 0.78).normalize();
const EIXO_Y = new THREE.Vector3(0, 1, 0);
const posicaoDesejada = new THREE.Vector3();

/** A câmera passeia devagar de um lado para o outro, sempre enquadrando a maquete inteira. */
function Camera({ alvo, parado }: { alvo: THREE.Vector3; parado: boolean }) {
  const primeiro = useRef(true);

  useFrame((state) => {
    const aspecto = state.size.width / state.size.height;
    // 0,4987 = 2 x tan(14°), metade do campo de visão de 28°.
    const distancia = Math.max(13, 9.6 / (0.4987 * aspecto));
    const giro = parado ? 0 : Math.sin(state.clock.elapsedTime * 0.35) * 0.45;
    posicaoDesejada
      .copy(DIRECAO_CAMERA)
      .applyAxisAngle(EIXO_Y, giro)
      .multiplyScalar(distancia)
      .add(alvo);
    if (parado || primeiro.current) state.camera.position.copy(posicaoDesejada);
    else state.camera.position.lerp(posicaoDesejada, 0.08);
    primeiro.current = false;
    state.camera.lookAt(alvo);
  });

  return null;
}

function Luzes() {
  const luz = useRef<THREE.DirectionalLight>(null);

  useLayoutEffect(() => {
    const l = luz.current;
    if (!l) return;
    l.shadow.mapSize.set(1024, 1024);
    l.shadow.bias = -0.0004;
    const c = l.shadow.camera;
    c.left = -6;
    c.right = 6;
    c.top = 6;
    c.bottom = -6;
    c.near = 1;
    c.far = 30;
    c.updateProjectionMatrix();
  }, []);

  return (
    <>
      <hemisphereLight args={["#ffffff", "#9aa6bd", 1.3]} />
      <directionalLight ref={luz} position={[4, 10, 6]} intensity={2.4} castShadow />
    </>
  );
}

/** O chão da maquete, com os pinos do Roblox. */
function Base({ cor }: { cor: string }) {
  const pinos = useRef<THREE.InstancedMesh>(null);
  const corPino = useMemo(() => new THREE.Color(cor).multiplyScalar(0.93), [cor]);

  useLayoutEffect(() => {
    const malha = pinos.current;
    if (!malha) return;
    const matriz = new THREE.Matrix4();
    let i = 0;
    for (let x = 0; x < LARGURA; x++) {
      for (let z = 0; z < PROFUNDIDADE; z++) {
        matriz.makeTranslation(-LARGURA / 2 + 0.5 + x, 0.04, -PROFUNDIDADE / 2 + 0.5 + z);
        malha.setMatrixAt(i++, matriz);
      }
    }
    malha.instanceMatrix.needsUpdate = true;
  }, []);

  return (
    <group>
      <mesh position={[0, -0.2, 0]} receiveShadow>
        <boxGeometry args={[LARGURA, 0.4, PROFUNDIDADE]} />
        <meshToonMaterial color={cor} />
        <Contorno espessura={3} />
      </mesh>
      <instancedMesh
        ref={pinos}
        args={[undefined, undefined, LARGURA * PROFUNDIDADE]}
        receiveShadow
        frustumCulled={false}
      >
        <cylinderGeometry args={[0.17, 0.17, 0.08, 16]} />
        <meshToonMaterial color={corPino} />
      </instancedMesh>
    </group>
  );
}

function Geometria({ peca }: { peca: Peca }) {
  const m = peca.medidas;
  switch (peca.forma) {
    case "caixa":
      return <boxGeometry args={[m[0], m[1], m[2]]} />;
    case "cilindro":
      return <cylinderGeometry args={[m[0], m[1], m[2], m[3]]} />;
    case "esfera":
      return <sphereGeometry args={[m[0], 20, 14]} />;
    case "toro":
      return <torusGeometry args={[m[0], m[1], 12, 40]} />;
  }
}

/** Todas as peças da maquete. As que têm animação mexem a cada quadro. */
function Pecas({ pecas, parado }: { pecas: Peca[]; parado: boolean }) {
  const malhas = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state, delta) => {
    if (parado) return;
    const t = state.clock.elapsedTime;
    pecas.forEach((peca, i) => {
      const malha = malhas.current[i];
      if (!malha || !peca.anim) return;
      // Peças no mesmo lugar (as duas partes de um "!") mexem juntas.
      const fase = peca.pos[0] * 1.3 + peca.pos[2] * 0.7;
      switch (peca.anim) {
        case "gira":
          malha.rotation.y += delta * 1.8;
          break;
        case "flutua":
          malha.position.y = peca.pos[1] + Math.sin(t * 2 + fase) * 0.1;
          break;
        case "balanca":
          malha.rotation.z = Math.sin(t * 3.2 + fase) * 0.16;
          break;
        case "passa": {
          const z = peca.pos[2] + t * 4.5 + PROFUNDIDADE / 2;
          malha.position.z = (z % PROFUNDIDADE) - PROFUNDIDADE / 2;
          break;
        }
        case "pulsa": {
          const s = 1 + Math.sin(t * 9 + fase) * 0.3;
          if (peca.forma === "caixa") malha.scale.set(1, s, s);
          else malha.scale.setScalar(s);
          break;
        }
      }
    });
  });

  return pecas.map((peca, i) => (
    <mesh
      key={i}
      ref={(malha) => {
        malhas.current[i] = malha;
      }}
      position={peca.pos}
      rotation={peca.rot}
      scale={peca.escala}
      castShadow={!peca.brilha}
      receiveShadow={!peca.brilha}
    >
      <Geometria peca={peca} />
      {peca.brilha ? (
        <meshBasicMaterial color={peca.cor} toneMapped={false} />
      ) : (
        <meshToonMaterial color={peca.cor} />
      )}
      {!peca.brilha && peca.contorno !== false && <Contorno espessura={2.5} />}
    </mesh>
  ));
}

/**
 * Maquete 3D de um dos jogos do curso.
 * É uma ilustração: o jogo de verdade é feito no Roblox Studio durante o curso.
 */
export default function CenaProjeto({ id }: { id: Projeto["id"] }) {
  const caixa = useRef<HTMLDivElement>(null);
  const visivel = useVisivel(caixa, "100px");
  const [parado] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const kit = KITS[id];
  const alvo = useMemo(() => new THREE.Vector3(...kit.alvo), [kit]);

  return (
    <div ref={caixa} className="absolute inset-0">
      <Canvas
        key={id}
        flat
        shadows="percentage"
        dpr={[1, 2]}
        frameloop={parado ? "demand" : visivel ? "always" : "never"}
        camera={{ position: [8, 7, 10], fov: 28 }}
        gl={{ antialias: true, alpha: true }}
        role="img"
        aria-label={kit.descricao}
        fallback={
          <p className="grid h-full place-items-center p-6 text-center font-semibold">
            Seu navegador não conseguiu mostrar a cena 3D.
          </p>
        }
      >
        <Luzes />
        <Camera alvo={alvo} parado={parado} />
        <Base cor={kit.chao} />
        <Pecas pecas={kit.pecas} parado={parado} />
        {kit.personagens.map((figura, i) => (
          <group key={i} position={figura.pos} rotation={[0, figura.rotY, 0]}>
            <RoboPadrao
              altura={1.2}
              acessorio={figura.acessorio}
              corAcessorio={figura.cor ?? CORES.vermelho}
              blaster={figura.blaster}
            />
          </group>
        ))}
      </Canvas>
    </div>
  );
}
