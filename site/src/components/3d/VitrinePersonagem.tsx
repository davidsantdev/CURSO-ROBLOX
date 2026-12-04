"use client";

import { Canvas, invalidate, useFrame } from "@react-three/fiber";
import { Outlines } from "@react-three/drei";
import {
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  type RefObject,
} from "react";
import type * as THREE from "three";
import { CORES } from "./cores";
import { Personagem } from "./Personagem";
import { useVisivel } from "./useVisivel";

type Giro = { alvo: number; arrastando: boolean; ultimoX: number };

function Giratorio({
  giro,
  automatico,
  children,
}: {
  giro: RefObject<Giro>;
  automatico: boolean;
  children: ReactNode;
}) {
  const grupo = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    const g = grupo.current;
    if (!g) return;
    if (automatico && !giro.current.arrastando) giro.current.alvo += delta * 0.45;
    g.rotation.y += (giro.current.alvo - g.rotation.y) * (automatico ? 0.12 : 1);
  });

  return <group ref={grupo}>{children}</group>;
}

function Luzes() {
  const luz = useRef<THREE.DirectionalLight>(null);

  useLayoutEffect(() => {
    const l = luz.current;
    if (!l) return;
    l.shadow.mapSize.set(1024, 1024);
    l.shadow.bias = -0.0005;
    const c = l.shadow.camera;
    c.left = -3;
    c.right = 3;
    c.top = 3;
    c.bottom = -3;
    c.near = 1;
    c.far = 20;
    c.updateProjectionMatrix();
  }, []);

  return (
    <>
      <hemisphereLight args={["#ffffff", "#9aa6bd", 1.3]} />
      <directionalLight ref={luz} position={[3, 6, 4]} intensity={2.2} castShadow />
    </>
  );
}

function Pedestal() {
  return (
    <mesh position={[0, -0.2, 0]} receiveShadow>
      <cylinderGeometry args={[1.05, 1.15, 0.4, 6]} />
      <meshToonMaterial color={CORES.papel} />
      <Outlines screenspace thickness={2.5} color={CORES.tinta} />
    </mesh>
  );
}

/** Personagem em destaque num pedestal. Gira sozinho e pode ser girado com o mouse, o dedo ou o teclado. */
export default function VitrinePersonagem() {
  const caixa = useRef<HTMLDivElement>(null);
  const visivel = useVisivel(caixa, "100px");
  const [reduzido] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const giro = useRef<Giro>({ alvo: -0.6, arrastando: false, ultimoX: 0 });

  function aoPressionar(evento: PointerEvent<HTMLDivElement>) {
    giro.current.arrastando = true;
    giro.current.ultimoX = evento.clientX;
    evento.currentTarget.setPointerCapture(evento.pointerId);
  }

  function aoMover(evento: PointerEvent<HTMLDivElement>) {
    if (!giro.current.arrastando) return;
    giro.current.alvo += (evento.clientX - giro.current.ultimoX) * 0.012;
    giro.current.ultimoX = evento.clientX;
    if (reduzido) invalidate();
  }

  function aoSoltar() {
    giro.current.arrastando = false;
  }

  function aoTeclar(evento: KeyboardEvent<HTMLDivElement>) {
    if (evento.key !== "ArrowLeft" && evento.key !== "ArrowRight") return;
    evento.preventDefault();
    giro.current.alvo += evento.key === "ArrowLeft" ? -0.4 : 0.4;
    if (reduzido) invalidate();
  }

  return (
    <div
      ref={caixa}
      tabIndex={0}
      role="img"
      aria-label="Personagem 3D. Arraste ou use as setas do teclado para girar."
      className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing"
      onPointerDown={aoPressionar}
      onPointerMove={aoMover}
      onPointerUp={aoSoltar}
      onPointerCancel={aoSoltar}
      onKeyDown={aoTeclar}
    >
      <Canvas
        flat
        shadows
        dpr={[1, 2]}
        frameloop={reduzido ? "demand" : visivel ? "always" : "never"}
        camera={{ position: [0, 1.5, 5.2], fov: 30 }}
        onCreated={({ camera }) => camera.lookAt(0, 0.92, 0)}
        gl={{ antialias: true, alpha: true }}
      >
        <Luzes />
        <Giratorio giro={giro} automatico={!reduzido}>
          <Pedestal />
          <Personagem altura={1.75} />
        </Giratorio>
      </Canvas>
    </div>
  );
}
