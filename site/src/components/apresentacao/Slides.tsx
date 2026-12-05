"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { configApresentacao, type Slide } from "@/apresentacao";
import { IconeCheck, IconeSeta } from "@/components/Icones";
import {
  demos,
  itensOferta,
  modulos,
  oferta,
  pais,
  paraQuem,
  projetos,
  site,
  type CorProjeto,
  type Imagem,
  type Projeto,
} from "@/conteudo";
import { realcarLinha } from "@/lib/realceLuau";

const COR: Record<CorProjeto, string> = {
  amarelo: "bg-amarelo text-tinta",
  azul: "bg-azul text-papel",
  vermelho: "bg-vermelho text-papel",
  verde: "bg-verde text-papel",
  ceu: "bg-ceu text-tinta",
};

// Marcadores das listas: o céu é claro demais sobre o fundo do slide, então usa o azul.
const MARCADOR: Record<CorProjeto, string> = {
  amarelo: "bg-amarelo",
  azul: "bg-azul",
  vermelho: "bg-vermelho",
  verde: "bg-verde",
  ceu: "bg-azul",
};

/** Conteúdo centralizado na altura do slide. */
const CENTRO = "absolute inset-0 flex flex-col justify-center px-[4.5cqw] pb-[1cqw]";

const buscarProjeto = (id: Projeto["id"]) => projetos.find((p) => p.id === id)!;
const totalAulas = modulos.reduce((soma, modulo) => soma + modulo.aulas.length, 0);

/** Slides de fundo escuro ou de imagem: a barra de progresso fica amarela neles. */
export function slideEscuro(slide: Slide) {
  return slide.tipo === "frase" || slide.tipo === "ia" || slide.tipo === "oferta" || slide.tipo === "jogo";
}

/* ---------- peças comuns ---------- */

function Marca({ claro = false }: { claro?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-[0.8cqw] ${claro ? "text-papel" : "text-tinta"}`}>
      <svg viewBox="0 0 40 32" aria-hidden="true" className="h-[2.1cqw] w-auto shrink-0">
        <rect x="8" y="3" width="9" height="7" rx="1.5" fill="#ffc93c" stroke="#151936" strokeWidth="2.5" />
        <rect x="23" y="3" width="9" height="7" rx="1.5" fill="#ffc93c" stroke="#151936" strokeWidth="2.5" />
        <rect x="2" y="8.5" width="36" height="20.5" rx="3.5" fill="#ffc93c" stroke="#151936" strokeWidth="2.5" />
      </svg>
      <span className="titulo-bloco text-[1.45cqw] leading-none whitespace-nowrap">{site.marca}</span>
    </span>
  );
}

function Etiqueta({ children, className = "bg-tinta text-papel" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-block rounded-[0.5cqw] px-[0.9cqw] py-[0.35cqw] font-mono text-[1.1cqw] font-semibold ${className}`}
    >
      {children}
    </span>
  );
}

/** Uma imagem que cobre o quadro inteiro. O quadro precisa ter posição relativa ou absoluta. */
function Foto({ imagem, sizes }: { imagem: Imagem; sizes: string }) {
  return (
    <Image
      src={imagem.src}
      alt={imagem.alt}
      fill
      sizes={sizes}
      loading="eager"
      className="object-cover"
      style={imagem.posicao ? { objectPosition: imagem.posicao } : undefined}
    />
  );
}

/** Selo em cima das imagens: diz que a imagem é ilustrativa e de onde ela veio. */
function Selo({ children = configApresentacao.seloImagem, className }: { children?: ReactNode; className: string }) {
  return (
    <span
      className={`rounded-full border-[0.15cqw] border-tinta bg-papel px-[1cqw] py-[0.35cqw] text-[1.05cqw] font-semibold whitespace-nowrap text-tinta ${className}`}
    >
      {children}
    </span>
  );
}

/* ---------- os slides ---------- */

// Ordem das imagens no mosaico: o obby em cima e as cores quentes e frias alternadas embaixo.
const ORDEM_DO_MOSAICO: Projeto["id"][] = ["obby", "corrida", "arena", "dinossauros", "faroeste"];

/** Uma imagem de cada jogo: o obby em cima, ocupando a largura toda, e os outros quatro embaixo. */
function Mosaico({ largura, className }: { largura: number; className?: string }) {
  return (
    <div className={className} style={{ width: `${largura}cqw` }}>
      <ul className="grid grid-cols-2 gap-[1.3cqw]">
        {ORDEM_DO_MOSAICO.map(buscarProjeto).map((projeto, i) => (
          <li
            key={projeto.id}
            className={`ap-tijolo ap-entrar relative overflow-hidden bg-tinta ${
              i === 0 ? "col-span-2 aspect-[16/7]" : "aspect-[16/10]"
            }`}
            style={{ animationDelay: `${0.15 + i * 0.08}s` }}
          >
            <Foto imagem={projeto.miniatura ?? projeto.imagem} sizes={`${i === 0 ? largura : largura / 2}vw`} />
            <span className="absolute bottom-[0.8cqw] left-[0.8cqw] rounded-full border-[0.13cqw] border-tinta bg-papel px-[0.8cqw] py-[0.2cqw] text-[1cqw] font-bold">
              {projeto.nome}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Capa({ slide }: { slide: Extract<Slide, { tipo: "capa" }> }) {
  return (
    <div className="ap-pinos absolute inset-0 bg-amarelo">
      <div className="absolute top-[4cqw] left-[5cqw]">
        <Marca />
      </div>
      <div className="absolute top-1/2 left-[5cqw] w-[47cqw] -translate-y-1/2">
        <Etiqueta>{slide.etiqueta}</Etiqueta>
        <h1 className="titulo-display mt-[1.8cqw] text-[6cqw]">{slide.titulo}</h1>
        <p className="mt-[2cqw] max-w-[42cqw] text-[2cqw] leading-snug font-medium">{slide.texto}</p>
      </div>
      <div className="absolute top-1/2 right-[4.5cqw] -translate-y-1/2">
        <Mosaico largura={38} />
        <p className="mt-[1.1cqw] text-right text-[0.95cqw] font-semibold">{configApresentacao.seloImagens}</p>
      </div>
    </div>
  );
}

function Frase({ slide }: { slide: Extract<Slide, { tipo: "frase" }> }) {
  return (
    <div className="absolute inset-0 grid place-items-center bg-estudio">
      <div className="w-[86cqw]">
        {slide.linhas.map((linha, i) => (
          <p
            key={linha}
            className={`ap-entrar titulo-display text-[5.6cqw] ${
              i === slide.linhas.length - 1 ? "text-amarelo" : "text-papel"
            } ${i > 0 ? "mt-[1.4cqw]" : ""}`}
            style={{ animationDelay: `${0.15 + i * 0.35}s` }}
          >
            {linha}
          </p>
        ))}
      </div>
    </div>
  );
}

function PedidoECodigo({ slide }: { slide: Extract<Slide, { tipo: "ia" }> }) {
  const demo = demos[slide.demo] ?? demos[0];
  const linhas = demo.codigo.split("\n");

  return (
    <div className="absolute inset-0 grid grid-cols-[minmax(0,4.2fr)_minmax(0,7.8fr)] items-center gap-[3cqw] bg-estudio px-[4.5cqw] text-papel">
      <div>
        <h2 className="titulo-secao text-[3.4cqw]">{slide.titulo}</h2>
        <div className="mt-[2.6cqw] rounded-[0.9cqw] border-[0.17cqw] border-sombra-estudio bg-estudio-2 p-[1.8cqw] shadow-[0.35cqw_0.35cqw_0_var(--color-sombra-estudio)]">
          <p className="text-[1.15cqw] font-bold text-amarelo">Seu pedido para a IA</p>
          <p className="mt-[0.6cqw] text-[1.85cqw] leading-snug">{demo.pedido}</p>
        </div>
        <p className="mt-[2.4cqw] text-[1.55cqw] leading-snug text-[#b9bfdc]">{slide.texto}</p>
      </div>

      <div className="overflow-hidden rounded-[0.9cqw] border-[0.17cqw] border-sombra-estudio bg-[#141625] shadow-[0.4cqw_0.4cqw_0_var(--color-sombra-estudio)]">
        <div className="flex items-center gap-[0.7cqw] border-b-[0.17cqw] border-sombra-estudio bg-estudio-2 px-[1.3cqw] py-[0.85cqw]">
          <span aria-hidden="true" className="size-[0.85cqw] rounded-[0.2cqw] bg-azul" />
          <span className="font-mono text-[1.05cqw] text-[#b9bfdc]">{demo.arquivo}</span>
        </div>
        <pre className="codigo py-[1.2cqw] font-mono text-[1.12cqw] leading-[1.6] text-[#dfe3f5]">
          <code>
            {linhas.map((linha, i) => (
              <span key={i} className="grid grid-cols-[3.4cqw_1fr]">
                <span aria-hidden="true" className="pr-[1.2cqw] text-right text-[#6b7296] select-none">
                  {i + 1}
                </span>
                <span className="pr-[1.5cqw] whitespace-pre">{linha ? realcarLinha(linha) : " "}</span>
              </span>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}

/** Do pedido ao jogo: três quadros que aparecem um depois do outro, no ritmo da fala. */
function AoVivo({ slide }: { slide: Extract<Slide, { tipo: "aoVivo" }> }) {
  const demo = demos[slide.demo] ?? demos[0];
  return (
    <div className="ap-pinos absolute inset-0 bg-ceu">
      <div className="absolute top-[4.5cqw] left-[4.5cqw]">
        <h2 className="titulo-display text-[4.6cqw]">{slide.titulo}</h2>
        <p className="mt-[1.2cqw] text-[1.9cqw] leading-snug font-medium">{slide.texto}</p>
      </div>
      <Selo className="absolute top-[4.5cqw] right-[4.5cqw]">{configApresentacao.seloImagens}</Selo>

      <ol className="absolute right-[4.5cqw] bottom-[5cqw] left-[4.5cqw] grid grid-cols-3 gap-[3.4cqw]">
        {slide.etapas.map((etapa, i) => (
          <li key={etapa.titulo} className="ap-entrar relative" style={{ animationDelay: `${etapa.aos}s` }}>
            {i > 0 && (
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="absolute top-[9.2cqw] -left-[3cqw] size-[2.6cqw]"
                fill="none"
                stroke="var(--color-tinta)"
                strokeWidth={3.2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 12h15M13 6l6 6-6 6" />
              </svg>
            )}
            <div className="ap-tijolo relative aspect-[4/3] overflow-hidden bg-estudio">
              {etapa.imagem ? (
                <Foto imagem={etapa.imagem} sizes="28vw" />
              ) : (
                <div className="absolute inset-0 flex flex-col justify-center p-[2.2cqw] text-papel">
                  <p className="text-[1.15cqw] font-bold text-amarelo">Seu pedido para a IA</p>
                  <p className="mt-[0.9cqw] text-[1.75cqw] leading-snug">“{demo.pedido}”</p>
                </div>
              )}
            </div>
            <p className="mt-[1.3cqw] flex items-center gap-[0.9cqw] text-[1.6cqw] leading-tight font-bold">
              <span className="ap-tijolo-leve grid size-[2.6cqw] shrink-0 place-items-center bg-amarelo font-mono text-[1.2cqw]">
                {i + 1}
              </span>
              {etapa.titulo}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Jogos({ slide }: { slide: Extract<Slide, { tipo: "jogos" }> }) {
  return (
    <div className={`ap-pinos bg-chao ${CENTRO}`}>
      <h2 className="titulo-display text-[5cqw]">{slide.titulo}</h2>
      <p className="mt-[1.2cqw] max-w-[80cqw] text-[1.8cqw] font-medium">{slide.texto}</p>
      <ol className="mt-[3.4cqw] grid grid-cols-5 gap-[1.8cqw]">
        {projetos.map((projeto, i) => (
          <li
            key={projeto.id}
            className="ap-tijolo ap-entrar flex flex-col overflow-hidden bg-papel"
            style={{ animationDelay: `${0.1 + i * 0.12}s` }}
          >
            <div className="relative h-[12.5cqw] border-b-[0.17cqw] border-tinta bg-tinta">
              <Foto imagem={projeto.miniatura ?? projeto.imagem} sizes="17vw" />
              <span
                className={`ap-tijolo-leve absolute top-[0.9cqw] left-[0.9cqw] px-[0.7cqw] py-[0.35cqw] font-mono text-[1.6cqw] leading-none font-semibold ${COR[projeto.cor]}`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="flex-1 p-[1.3cqw]">
              <h3 className="titulo-bloco text-[1.75cqw] leading-tight">{projeto.nome}</h3>
              <p className="mt-[0.6cqw] text-[1.25cqw] leading-snug text-tinta-suave">{projeto.chamada}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="absolute right-[4.5cqw] bottom-[3cqw] text-[0.95cqw] font-semibold">
        {configApresentacao.seloImagens}
      </p>
    </div>
  );
}

/** Um jogo do curso: a imagem ocupa o slide inteiro e o texto fica num painel à esquerda. */
function Jogo({ slide }: { slide: Extract<Slide, { tipo: "jogo" }> }) {
  const projeto = buscarProjeto(slide.projeto);
  const numero = projetos.indexOf(projeto) + 1;

  return (
    <div className="absolute inset-0 overflow-hidden bg-tinta">
      {projeto.video ? (
        <video
          src={projeto.video}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <Foto imagem={projeto.imagem} sizes="100vw" />
      )}
      <div aria-hidden="true" className="absolute inset-y-0 left-0 w-[56cqw] bg-linear-to-r from-tinta/45 to-transparent" />

      <div className="ap-tijolo absolute top-[3.5cqw] bottom-[3.5cqw] left-[3.5cqw] flex w-[37cqw] flex-col overflow-hidden bg-papel">
        <div className={`h-[1.1cqw] shrink-0 border-b-[0.17cqw] border-tinta ${COR[projeto.cor]}`} />
        <div className="flex flex-1 flex-col px-[2.6cqw] pt-[2.3cqw] pb-[2.5cqw]">
          <div>
            <Etiqueta>
              Projeto {numero} de {projetos.length}
            </Etiqueta>
          </div>
          <h2 className="titulo-display mt-[1.5cqw] text-[4.1cqw]">{projeto.nome}</h2>
          <p className="mt-[1.2cqw] text-[1.85cqw] leading-tight font-semibold">{projeto.chamada}</p>
          <p className="mt-[0.9cqw] text-[1.4cqw] leading-snug text-tinta-suave">{projeto.resumo}</p>
          <div className="mt-auto pt-[1.6cqw]">
            <p className="text-[1.2cqw] font-bold">O que você constrói</p>
            <ul className="mt-[0.9cqw] space-y-[0.7cqw]">
              {projeto.aulas.map((aula) => (
                <li key={aula} className="flex gap-[0.9cqw] text-[1.4cqw] leading-snug">
                  <span
                    aria-hidden="true"
                    className={`mt-[0.35cqw] size-[1.1cqw] shrink-0 rounded-[0.25cqw] border-[0.15cqw] border-tinta ${MARCADOR[projeto.cor]}`}
                  />
                  {aula}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {!projeto.video && projeto.detalhe && (
        <div
          className="ap-tijolo ap-entrar absolute right-[3.5cqw] bottom-[3.5cqw] aspect-[16/10] w-[25cqw] overflow-hidden bg-tinta"
          style={{ animationDelay: "0.3s" }}
        >
          <Foto imagem={projeto.detalhe} sizes="25vw" />
        </div>
      )}
      <Selo className="absolute top-[3.5cqw] right-[3.5cqw]">
        {projeto.video ? "Jogo feito no Roblox Studio" : configApresentacao.seloImagem}
      </Selo>
    </div>
  );
}

function Personagens({ slide }: { slide: Extract<Slide, { tipo: "personagens" }> }) {
  return (
    <div className="ap-pinos absolute inset-0 bg-chao">
      <div className="absolute top-1/2 left-[4.5cqw] w-[44cqw] -translate-y-1/2">
        <h2 className="titulo-display text-[4.5cqw]">{slide.titulo}</h2>
        <p className="mt-[1.4cqw] text-[1.7cqw] leading-snug">{slide.texto}</p>
        <ol className="mt-[2.4cqw] space-y-[1cqw]">
          {slide.passos.map((passo, i) => (
            <li key={passo} className="flex items-center gap-[1.1cqw] text-[1.55cqw] font-medium">
              <span className="ap-tijolo-leve grid size-[2.8cqw] shrink-0 place-items-center bg-amarelo font-mono text-[1.25cqw] font-semibold">
                {i + 1}
              </span>
              {passo}
            </li>
          ))}
        </ol>
      </div>
      <div className="ap-tijolo absolute top-1/2 right-[5cqw] aspect-square w-[40cqw] -translate-y-1/2 overflow-hidden bg-tinta">
        <Foto imagem={slide.imagem} sizes="40vw" />
        <Selo className="absolute bottom-[1.2cqw] left-[1.2cqw]" />
      </div>
    </div>
  );
}

function Metodo({ slide }: { slide: Extract<Slide, { tipo: "metodo" }> }) {
  const cores = ["bg-amarelo", "bg-azul text-papel", "bg-verde text-papel"];
  return (
    <div className={`ap-pinos bg-chao ${CENTRO}`}>
      <h2 className="titulo-display text-[4.8cqw]">{slide.titulo}</h2>
      <ol className="mt-[3.6cqw] grid grid-cols-3 gap-[2.4cqw]">
        {slide.passos.map((passo, i) => (
          <li
            key={passo.titulo}
            className="ap-tijolo ap-entrar bg-papel p-[2.2cqw]"
            style={{ animationDelay: `${0.1 + i * 0.15}s` }}
          >
            <span
              className={`ap-tijolo-leve grid size-[4.2cqw] place-items-center font-mono text-[2cqw] font-semibold ${cores[i % cores.length]}`}
            >
              {i + 1}
            </span>
            <h3 className="titulo-secao mt-[1.6cqw] text-[3cqw]">{passo.titulo}</h3>
            <p className="mt-[0.8cqw] text-[1.7cqw] leading-snug text-tinta-suave">{passo.texto}</p>
          </li>
        ))}
      </ol>
      <p className="ap-tijolo-leve mt-[3.4cqw] self-start bg-amarelo px-[1.6cqw] py-[0.9cqw] text-[2cqw] font-bold">
        {slide.destaque}
      </p>
    </div>
  );
}

function Grade({ slide }: { slide: Extract<Slide, { tipo: "grade" }> }) {
  return (
    <div className={`ap-pinos bg-chao ${CENTRO}`}>
      <div className="flex items-end justify-between gap-[3cqw]">
        <h2 className="titulo-display text-[4.6cqw]">{slide.titulo}</h2>
        <p className="mb-[0.4cqw] text-[1.8cqw] font-semibold">
          {modulos.length} módulos · {totalAulas} aulas · {projetos.length} jogos
        </p>
      </div>
      <ol className="mt-[3cqw] grid grid-cols-4 gap-[1.3cqw]">
        {modulos.map((modulo, i) => {
          const projeto = projetos.find((p) => p.aulas === modulo.aulas);
          return (
            <li
              key={modulo.titulo}
              className={`ap-tijolo-leve flex min-h-[9.4cqw] flex-col justify-between gap-[0.8cqw] p-[1.1cqw] ${
                projeto ? COR[projeto.cor] : "bg-papel"
              }`}
            >
              <span className="flex items-center justify-between">
                <span className="font-mono text-[1.15cqw] font-semibold opacity-80">
                  Módulo {String(i + 1).padStart(2, "0")}
                </span>
                {projeto && (
                  <span className="rounded-full border-[0.13cqw] border-tinta bg-papel px-[0.7cqw] py-[0.15cqw] text-[0.95cqw] font-bold text-tinta">
                    Jogo
                  </span>
                )}
              </span>
              <span className="titulo-bloco text-[1.45cqw] leading-tight">
                {projeto ? projeto.nome : modulo.titulo}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function Dinheiro({ slide }: { slide: Extract<Slide, { tipo: "dinheiro" }> }) {
  const cores = ["bg-amarelo", "bg-azul", "bg-verde"];
  return (
    <div className={`ap-pinos bg-verde-claro ${CENTRO}`}>
      <h2 className="titulo-display text-[4.8cqw]">{slide.titulo}</h2>
      <p className="mt-[1.4cqw] max-w-[64cqw] text-[1.9cqw] leading-snug font-medium">{slide.texto}</p>
      <ul className="mt-[3.4cqw] grid grid-cols-3 gap-[2.2cqw]">
        {slide.itens.map((item, i) => (
          <li key={item.titulo} className="ap-tijolo overflow-hidden bg-papel">
            <div className={`h-[1.1cqw] border-b-[0.17cqw] border-tinta ${cores[i % cores.length]}`} />
            <div className="p-[2cqw]">
              <h3 className="titulo-bloco text-[2.1cqw]">{item.titulo}</h3>
              <p className="mt-[0.8cqw] text-[1.5cqw] leading-snug text-tinta-suave">{item.texto}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-[2.8cqw] text-[1.35cqw] font-medium text-tinta-suave">{slide.aviso}</p>
    </div>
  );
}

function ParaQuem({ slide }: { slide: Extract<Slide, { tipo: "paraQuem" }> }) {
  const colunas = [
    { titulo: paraQuem.tituloSim, itens: paraQuem.sim, Icone: IconeCheck },
    { titulo: paraQuem.tituloCombinado, itens: paraQuem.combinado, Icone: IconeSeta },
  ];
  return (
    <div className={`ap-pinos bg-chao ${CENTRO}`}>
      <h2 className="titulo-display text-[4.8cqw]">{slide.titulo}</h2>
      <div className="mt-[3.4cqw] grid grid-cols-2 gap-[2.4cqw]">
        {colunas.map(({ titulo, itens, Icone }) => (
          <div key={titulo} className="ap-tijolo bg-papel p-[2.4cqw]">
            <h3 className="titulo-bloco text-[2.2cqw]">{titulo}</h3>
            <ul className="mt-[1.6cqw] space-y-[1.1cqw]">
              {itens.map((item) => (
                <li key={item} className="flex gap-[1cqw] text-[1.55cqw] leading-snug">
                  <Icone className="mt-[0.15cqw] size-[1.9cqw] shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function Pais({ slide }: { slide: Extract<Slide, { tipo: "pais" }> }) {
  return (
    <div className={`ap-pinos bg-azul-claro ${CENTRO}`}>
      <h2 className="titulo-display text-[4.8cqw]">{slide.titulo}</h2>
      <p className="mt-[1.4cqw] max-w-[66cqw] text-[1.9cqw] leading-snug font-medium">{slide.texto}</p>
      <ul className="mt-[3.2cqw] grid grid-cols-2 gap-[1.8cqw]">
        {pais.fatos.map((fato) => (
          <li key={fato.titulo} className="ap-tijolo bg-papel px-[2cqw] py-[1.7cqw]">
            <h3 className="titulo-bloco text-[1.9cqw]">{fato.titulo}</h3>
            <p className="mt-[0.5cqw] text-[1.5cqw] leading-snug text-tinta-suave">{fato.texto}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Oferta({ slide }: { slide: Extract<Slide, { tipo: "oferta" }> }) {
  return (
    <div className={`ap-pinos-claros bg-azul ${CENTRO}`}>
      <h2 className="titulo-display text-[4.4cqw] text-papel">{slide.titulo}</h2>
      <div className="ap-tijolo mt-[2.6cqw] grid grid-cols-[minmax(0,7fr)_minmax(0,5fr)] overflow-hidden bg-papel">
        <div className="p-[2.4cqw]">
          <h3 className="titulo-bloco text-[1.9cqw]">O que está incluído</h3>
          <ul className="mt-[1.4cqw] space-y-[0.85cqw]">
            {itensOferta.map((item) => (
              <li key={item} className="flex gap-[0.9cqw] text-[1.4cqw] leading-snug">
                <IconeCheck className="mt-[0.1cqw] size-[1.7cqw] shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col border-l-[0.17cqw] border-tinta bg-amarelo p-[2.4cqw]">
          <p className="text-[1.35cqw] font-semibold">Inscrição completa</p>
          <p className="titulo-display mt-[0.8cqw] text-[5.4cqw]">{oferta.preco}</p>
          <p className="mt-[0.8cqw] text-[1.5cqw] font-semibold">{oferta.parcelamento}</p>
          <p className="mt-[0.4cqw] text-[1.25cqw]">Pagamento por {oferta.formasDePagamento}.</p>
          <p className="ap-tijolo-leve mt-[1.6cqw] bg-verde px-[1.1cqw] py-[0.7cqw] text-[1.35cqw] leading-snug font-bold text-papel">
            Garantia de {oferta.garantiaDias} dias: se não gostar, 100% do valor de volta
          </p>
          <p className="mt-auto pt-[1.4cqw] text-[1.25cqw]">
            Inscrições em <strong className="text-[1.5cqw]">{configApresentacao.link}</strong>
          </p>
          <p className="mt-[0.4cqw] text-[1.1cqw]">Menor de idade? A compra é feita por um adulto.</p>
        </div>
      </div>
    </div>
  );
}

function Final({ slide }: { slide: Extract<Slide, { tipo: "final" }> }) {
  return (
    <div className="ap-pinos absolute inset-0 bg-amarelo">
      <div className="absolute top-[45%] left-[5cqw] w-[50cqw] -translate-y-1/2">
        <h2 className="titulo-display text-[5.6cqw]">{slide.titulo}</h2>
        <p className="mt-[2.4cqw] text-[2.2cqw] font-semibold">{slide.texto}</p>
        <p className="ap-tijolo mt-[1.2cqw] inline-block bg-papel px-[1.6cqw] py-[0.9cqw] text-[2cqw] font-bold">
          {configApresentacao.link}
        </p>
      </div>
      <Mosaico largura={34} className="absolute top-[4.5cqw] right-[5cqw]" />
      <div className="absolute right-[5cqw] bottom-[3.2cqw] left-[5cqw] flex items-end justify-between gap-[3cqw]">
        <div className="space-y-[0.4cqw]">
          <p className="text-[1.1cqw] font-medium">{configApresentacao.aviso}</p>
          <p className="text-[0.95cqw]">{configApresentacao.creditoImagens}</p>
        </div>
        <Marca />
      </div>
    </div>
  );
}

export function SlideAtual({ slide }: { slide: Slide }) {
  switch (slide.tipo) {
    case "capa":
      return <Capa slide={slide} />;
    case "frase":
      return <Frase slide={slide} />;
    case "ia":
      return <PedidoECodigo slide={slide} />;
    case "aoVivo":
      return <AoVivo slide={slide} />;
    case "jogos":
      return <Jogos slide={slide} />;
    case "jogo":
      return <Jogo slide={slide} />;
    case "personagens":
      return <Personagens slide={slide} />;
    case "metodo":
      return <Metodo slide={slide} />;
    case "grade":
      return <Grade slide={slide} />;
    case "dinheiro":
      return <Dinheiro slide={slide} />;
    case "paraQuem":
      return <ParaQuem slide={slide} />;
    case "pais":
      return <Pais slide={slide} />;
    case "oferta":
      return <Oferta slide={slide} />;
    case "final":
      return <Final slide={slide} />;
  }
}
