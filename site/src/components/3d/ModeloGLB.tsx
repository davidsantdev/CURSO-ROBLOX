"use client";

import { useAnimations, useGLTF } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { clone as clonarComEsqueleto } from "three/examples/jsm/utils/SkeletonUtils.js";

/**
 * Mostra um modelo .glb (por exemplo, exportado da Tripo).
 * O modelo é redimensionado para a altura pedida e apoiado no chão.
 * Se tiver animações, toca a que se chama "idle" (ou a primeira que existir).
 */
export function ModeloGLB({ url, altura }: { url: string; altura: number }) {
  const { scene, animations } = useGLTF(url);
  const grupo = useRef<THREE.Group>(null);

  const { copia, escala, deslocamento } = useMemo(() => {
    const copia = clonarComEsqueleto(scene);
    copia.traverse((objeto) => {
      const malha = objeto as THREE.Mesh;
      if (malha.isMesh) {
        malha.castShadow = true;
        malha.receiveShadow = true;
      }
    });
    const caixa = new THREE.Box3().setFromObject(copia);
    const tamanho = caixa.getSize(new THREE.Vector3());
    const centro = caixa.getCenter(new THREE.Vector3());
    return {
      copia,
      escala: tamanho.y > 0 ? altura / tamanho.y : 1,
      deslocamento: [-centro.x, -caixa.min.y, -centro.z] as [number, number, number],
    };
  }, [scene, altura]);

  const { actions, names } = useAnimations(animations, grupo);

  useEffect(() => {
    const nome = names.find((n) => /idle|parado|stand/i.test(n)) ?? names[0];
    const acao = nome ? actions[nome] : null;
    acao?.reset().fadeIn(0.3).play();
    return () => {
      acao?.fadeOut(0.3);
    };
  }, [actions, names]);

  return (
    <group ref={grupo} scale={escala}>
      <primitive object={copia} position={deslocamento} />
    </group>
  );
}
