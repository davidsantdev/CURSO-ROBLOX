"use client";

import { useFrame } from "@react-three/fiber";
import { Contorno } from "./Contorno";
import { useLayoutEffect, useRef } from "react";
import * as THREE from "three";
import { CORES } from "./cores";
import { Personagem } from "./Personagem";
import type { EstadoPersonagem } from "./RoboPadrao";

/**
 * esperando/digitando: o chão está vazio enquanto o pedido é digitado.
 * construindo: os blocos caem no lugar.
 * jogando: o personagem percorre o obby em loop, e as plataformas somem atrás dele.
 * estatico: tudo pronto e parado (para quem prefere menos movimento).
 */
export type Fase = "esperando" | "digitando" | "construindo" | "jogando" | "estatico";

type Vetor = [number, number, number];
type Bloco = { pos: Vetor; tam: Vetor; cor: string };

// Caminho do obby: início, quatro plataformas que somem e a chegada.
const PLATAFORMAS: Bloco[] = [
  { pos: [-3.4, 0.3, 1.5], tam: [1.7, 0.6, 1.7], cor: CORES.papel },
  { pos: [-1.8, 0.95, 0.65], tam: [1.1, 0.34, 1.1], cor: CORES.amarelo },
  { pos: [-0.4, 1.6, 1.3], tam: [1.1, 0.34, 1.1], cor: CORES.azul },
  { pos: [0.95, 2.25, 0.4], tam: [1.1, 0.34, 1.1], cor: CORES.vermelho },
  { pos: [2.1, 2.9, -0.6], tam: [1.1, 0.34, 1.1], cor: CORES.verde },
  { pos: [3.4, 3.5, -1.6], tam: [1.8, 0.5, 1.8], cor: CORES.papel },
];
const ULTIMA = PLATAFORMAS.length - 1;
const TORRE: Bloco = { pos: [3.4, 1.625, -1.6], tam: [0.8, 3.25, 0.8], cor: CORES.torre };

const topo = (b: Bloco) => b.pos[1] + b.tam[1] / 2;
const PONTOS = PLATAFORMAS.map((b) => new THREE.Vector3(b.pos[0], topo(b), b.pos[2]));
const POS_BANDEIRA: Vetor = [
  PLATAFORMAS[ULTIMA].pos[0] + 0.5,
  topo(PLATAFORMAS[ULTIMA]),
  PLATAFORMAS[ULTIMA].pos[2] - 0.5,
];

// Construção: ordem em que cada peça cai.
const ORDEM_PLATAFORMA = [0, 1, 2, 3, 4, 6];
const ORDEM_TORRE = 5;
const ORDEM_BANDEIRA = 7;
const INTERVALO = 0.17;
const QUEDA = 0.5;
const ALTURA_QUEDA = 5;
const POUSO = 0.22;
const FIM_CONSTRUCAO = ORDEM_BANDEIRA * INTERVALO + QUEDA + POUSO + 0.35;

// Jogo: tempos do percurso do personagem, em segundos.
const ESPERA = 0.8;
const PULO = 0.6;
const PAUSA = 0.4;
const ARCO = 1.0;
const SALTOS = ULTIMA;
const FIM_SALTOS = ESPERA + SALTOS * (PULO + PAUSA);
const FESTA = 1.7;
const RECOMECO = 1.0;
const CICLO = FIM_SALTOS + FESTA + RECOMECO;

const limitar = (x: number) => Math.min(Math.max(x, 0), 1);
const saidaComVolta = (x: number) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
const direcao = (de: number, para: number) =>
  Math.atan2(PONTOS[para].x - PONTOS[de].x, PONTOS[para].z - PONTOS[de].z);

function aproximarAngulo(atual: number, alvo: number, fator: number) {
  let diferenca = (alvo - atual) % (Math.PI * 2);
  if (diferenca > Math.PI) diferenca -= Math.PI * 2;
  if (diferenca < -Math.PI) diferenca += Math.PI * 2;
  return atual + diferenca * fator;
}

/** Posiciona uma peça durante a queda. tc é o tempo desde o início da construção. */
function aplicarQueda(peca: THREE.Object3D | null, bloco: Bloco, tc: number, ordem: number) {
  if (!peca) return;
  const ti = tc - ordem * INTERVALO;
  if (ti < 0) {
    peca.visible = false;
    return;
  }
  peca.visible = true;
  let dy = 0;
  let largura = 1;
  let alturaEscala = 1;
  if (ti < QUEDA) {
    const p = ti / QUEDA;
    dy = ALTURA_QUEDA * (1 - p * p);
  } else if (ti < QUEDA + POUSO) {
    const k = Math.sin(((ti - QUEDA) / POUSO) * Math.PI);
    largura = 1 + 0.08 * k;
    alturaEscala = 1 - 0.16 * k;
  }
  peca.position.set(bloco.pos[0], bloco.pos[1] + dy, bloco.pos[2]);
  peca.scale.set(largura, alturaEscala, largura);
}

const DIRECAO_CAMERA = new THREE.Vector3(0.5, 0.42, 0.76).normalize();
const ALVO_CAMERA = new THREE.Vector3(0.5, 3.4, 0);
const posicaoDesejada = new THREE.Vector3();

function Camera({ instantaneo }: { instantaneo: boolean }) {
  useFrame((state) => {
    const aspecto = state.size.width / state.size.height;
    // Afasta a câmera até o obby inteiro (cerca de 12,5 unidades de largura) caber na tela.
    const distancia = Math.max(17, 12.5 / (0.4987 * aspecto));
    posicaoDesejada.copy(DIRECAO_CAMERA).multiplyScalar(distancia).add(ALVO_CAMERA);
    posicaoDesejada.x += state.pointer.x * 0.8;
    posicaoDesejada.y += state.pointer.y * 0.45;
    if (instantaneo) state.camera.position.copy(posicaoDesejada);
    else state.camera.position.lerp(posicaoDesejada, 0.05);
    state.camera.lookAt(ALVO_CAMERA);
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
    c.left = -8;
    c.right = 8;
    c.top = 8;
    c.bottom = -8;
    c.near = 1;
    c.far = 40;
    c.updateProjectionMatrix();
  }, []);

  return (
    <>
      <hemisphereLight args={["#ffffff", "#9aa6bd", 1.3]} />
      <directionalLight ref={luz} position={[4, 10, 7]} intensity={2.4} castShadow />
    </>
  );
}

const PINOS_X = 12;
const PINOS_Z = 8;

/** O chão do estúdio, com pinos. */
function Baseplate() {
  const pinos = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const malha = pinos.current;
    if (!malha) return;
    const matriz = new THREE.Matrix4();
    let i = 0;
    for (let x = 0; x < PINOS_X; x++) {
      for (let z = 0; z < PINOS_Z; z++) {
        matriz.makeTranslation(-PINOS_X / 2 + 0.5 + x, 0.04, -PINOS_Z / 2 + 0.5 + z);
        malha.setMatrixAt(i++, matriz);
      }
    }
    malha.instanceMatrix.needsUpdate = true;
  }, []);

  return (
    <group>
      <mesh position={[0, -0.2, 0]} receiveShadow>
        <boxGeometry args={[PINOS_X, 0.4, PINOS_Z]} />
        <meshToonMaterial color={CORES.chaoCena} />
        <Contorno espessura={3} />
      </mesh>
      <instancedMesh
        ref={pinos}
        args={[undefined, undefined, PINOS_X * PINOS_Z]}
        receiveShadow
        castShadow
        frustumCulled={false}
      >
        <cylinderGeometry args={[0.17, 0.17, 0.08, 16]} />
        <meshToonMaterial color={CORES.pino} />
      </instancedMesh>
    </group>
  );
}

const corBandeira = new THREE.Color();

export function CenaObby({
  fase,
  instantaneo,
  aoConstruir,
}: {
  fase: Fase;
  instantaneo: boolean;
  aoConstruir: () => void;
}) {
  const plataformas = useRef<(THREE.Mesh | null)[]>([]);
  const torre = useRef<THREE.Mesh>(null);
  const bandeira = useRef<THREE.Group>(null);
  const pano = useRef<THREE.Group>(null);
  const materialPano = useRef<THREE.MeshToonMaterial>(null);
  const avatar = useRef<THREE.Group>(null);
  const estadoAvatar = useRef<EstadoPersonagem>({ noAr: 0, comemorando: 0 });
  // Cada fase conta o próprio tempo a partir de zero. A troca é percebida no
  // próprio quadro, para nenhum quadro usar o relógio da fase anterior.
  const relogio = useRef<{ fase: Fase | null; inicio: number; avisou: boolean }>({
    fase: null,
    inicio: 0,
    avisou: false,
  });

  useFrame((state) => {
    const agora = state.clock.elapsedTime;
    const r = relogio.current;
    if (r.fase !== fase) {
      r.fase = fase;
      r.inicio = agora;
      r.avisou = false;
    }
    const t = agora - r.inicio;

    const pronto = fase === "jogando" || fase === "estatico";
    const tc = pronto ? Infinity : fase === "construindo" ? t : -1;

    // Peças: queda durante a construção, posição final depois.
    PLATAFORMAS.forEach((bloco, i) => {
      aplicarQueda(plataformas.current[i], bloco, tc, ORDEM_PLATAFORMA[i]);
    });
    aplicarQueda(torre.current, TORRE, tc, ORDEM_TORRE);

    const tb = tc - ORDEM_BANDEIRA * INTERVALO;
    if (bandeira.current) {
      bandeira.current.visible = tb >= 0;
      const s = tb === Infinity ? 1 : saidaComVolta(limitar(tb / 0.45));
      bandeira.current.scale.setScalar(Math.max(s, 0.001));
    }
    if (pano.current && !instantaneo) pano.current.rotation.y = Math.sin(agora * 3) * 0.15;

    if (fase === "construindo" && t > FIM_CONSTRUCAO && !r.avisou) {
      r.avisou = true;
      aoConstruir();
    }

    // Personagem e plataformas que somem.
    const av = avatar.current;
    let bandeiraAtiva = false;

    if (av && fase === "jogando") {
      const tl = t % CICLO;
      const pos = av.position;
      let noAr = 0;
      let comemorando = 0;
      let escala = 1;
      let amassado = 0;
      let angulo = direcao(0, 1);
      let anguloDireto = false;

      if (tl < ESPERA) {
        pos.copy(PONTOS[0]);
        escala = saidaComVolta(limitar(tl / 0.35));
      } else if (tl < FIM_SALTOS) {
        const u = tl - ESPERA;
        const k = Math.min(Math.floor(u / (PULO + PAUSA)), SALTOS - 1);
        const local = u - k * (PULO + PAUSA);
        if (local < PULO) {
          const s = local / PULO;
          pos.lerpVectors(PONTOS[k], PONTOS[k + 1], s);
          pos.y += ARCO * 4 * s * (1 - s);
          noAr = Math.sin(Math.PI * s);
          angulo = direcao(k, k + 1);
        } else {
          pos.copy(PONTOS[k + 1]);
          const tp = local - PULO;
          amassado = tp < 0.18 ? Math.sin((tp / 0.18) * Math.PI) : 0;
          angulo = k + 2 <= SALTOS ? direcao(k + 1, k + 2) : direcao(k, k + 1);
        }
        bandeiraAtiva = k === SALTOS - 1 && local >= PULO;
      } else if (tl < FIM_SALTOS + FESTA) {
        const tf = tl - FIM_SALTOS;
        pos.copy(PONTOS[ULTIMA]);
        pos.y += Math.abs(Math.sin(tf * 5)) * 0.25 * (1 - tf / FESTA);
        comemorando = 1;
        angulo = direcao(ULTIMA - 1, ULTIMA) + tf * 5;
        anguloDireto = true;
        bandeiraAtiva = true;
      } else {
        const tr = tl - FIM_SALTOS - FESTA;
        pos.copy(PONTOS[ULTIMA]);
        escala = 1 - limitar(tr / 0.3);
        bandeiraAtiva = tr < 0.3;
      }

      av.visible = escala > 0.01;
      av.rotation.y = anguloDireto ? angulo : aproximarAngulo(av.rotation.y, angulo, 0.2);
      av.scale.set(escala * (1 + 0.1 * amassado), escala * (1 - 0.15 * amassado), escala * (1 + 0.1 * amassado));
      estadoAvatar.current.noAr = noAr;
      estadoAvatar.current.comemorando = comemorando;

      // Cada plataforma colorida some logo depois que o personagem sai dela.
      for (let j = 1; j < ULTIMA; j++) {
        const malha = plataformas.current[j];
        if (!malha) continue;
        let s = 1;
        const saida = ESPERA + j * (PULO + PAUSA) + PULO * 0.3;
        if (tl > saida) s = 1 - Math.pow(limitar((tl - saida) / 0.35), 3);
        const volta = FIM_SALTOS + FESTA + j * 0.09;
        if (tl > volta) s = saidaComVolta(limitar((tl - volta) / 0.4));
        malha.scale.setScalar(Math.max(s, 0.001));
        malha.visible = s > 0.01;
      }
    } else if (av && fase === "estatico") {
      av.visible = true;
      av.position.copy(PONTOS[ULTIMA]);
      av.rotation.y = direcao(ULTIMA - 1, ULTIMA);
      av.scale.setScalar(1);
      estadoAvatar.current.noAr = 0;
      estadoAvatar.current.comemorando = 0;
      bandeiraAtiva = true;
    } else if (av) {
      av.visible = false;
    }

    if (materialPano.current) {
      corBandeira.set(bandeiraAtiva ? CORES.verde : CORES.bandeiraInativa);
      materialPano.current.color.lerp(corBandeira, instantaneo ? 1 : 0.15);
    }
  });

  return (
    <>
      <Luzes />
      <Camera instantaneo={instantaneo} />
      <Baseplate />

      {PLATAFORMAS.map((bloco, i) => (
        <mesh
          key={i}
          ref={(malha) => {
            plataformas.current[i] = malha;
          }}
          position={bloco.pos}
          visible={false}
          castShadow
          receiveShadow
        >
          <boxGeometry args={bloco.tam} />
          <meshToonMaterial color={bloco.cor} />
          <Contorno espessura={3} />
        </mesh>
      ))}

      <mesh ref={torre} position={TORRE.pos} visible={false} castShadow receiveShadow>
        <boxGeometry args={TORRE.tam} />
        <meshToonMaterial color={TORRE.cor} />
        <Contorno espessura={3} />
      </mesh>

      <group ref={bandeira} position={POS_BANDEIRA} visible={false}>
        <mesh position={[0, 0.7, 0]} castShadow>
          <cylinderGeometry args={[0.045, 0.045, 1.4, 12]} />
          <meshToonMaterial color={CORES.tinta} />
        </mesh>
        {/* o pano gira em volta do mastro, não do próprio centro */}
        <group ref={pano} position={[0, 1.2, 0]}>
          <mesh position={[0.32, 0, 0]} castShadow>
            <boxGeometry args={[0.6, 0.36, 0.05]} />
            <meshToonMaterial ref={materialPano} color={CORES.bandeiraInativa} />
            <Contorno />
          </mesh>
        </group>
      </group>

      <group ref={avatar} visible={false}>
        <Personagem altura={1.2} estado={estadoAvatar} />
      </group>
    </>
  );
}
