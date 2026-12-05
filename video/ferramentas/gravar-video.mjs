/**
 * GRAVA O VÍDEO DA APRESENTAÇÃO
 *
 * Abre a apresentação (http://localhost:3000/apresentacao) num navegador invisível,
 * mostra cada slide pelo tempo exato do áudio dele e junta tudo num MP4 com a voz.
 *
 * Antes de rodar:
 *   1. o site precisa estar no ar (na pasta site: npm run dev);
 *   2. os áudios ficam em video/audios, com o número do slide: 01.mp3, 02.mp3 ... 17.mp3.
 *
 * Uso (dentro da pasta video):
 *   npm run gravar                     grava os 17 slides
 *   npm run gravar -- --so=1,6,8       grava só alguns slides (para testar)
 *   npm run gravar -- --teste          slide sem áudio vira 5 s de silêncio (para testar)
 *
 * Resultado: video/saida/apresentacao.mp4 (1920x1080, 30 quadros por segundo).
 */

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ffmpeg from "ffmpeg-static";
import { chromium } from "playwright-core";

const PASTA = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const AUDIOS = path.join(PASTA, "audios");
const SAIDA = path.join(PASTA, "saida");
const QUADROS = path.join(PASTA, ".quadros");

const LARGURA = 1920;
const ALTURA = 1080;
const FPS = 30;
const TOTAL_SLIDES = 17;
const ANTES = 0.3; // segundos de slide antes da fala começar (a entrada do slide)
const DEPOIS = 0.4; // segundos de slide depois que a fala termina
const FIM = 2; // segundos a mais no último slide, para o vídeo não acabar de repente

const opcoes = Object.fromEntries(
  process.argv.slice(2).map((arg) => {
    const [chave, valor = "1"] = arg.replace(/^--/, "").split("=");
    return [chave, valor];
  }),
);
const url = opcoes.url ?? "http://localhost:3000/apresentacao";
const teste = "teste" in opcoes;
const slides = opcoes.so
  ? opcoes.so.split(",").map(Number)
  : Array.from({ length: TOTAL_SLIDES }, (_, i) => i + 1);

const doisDigitos = (n) => String(n).padStart(2, "0");
const caminhoFfmpeg = (p) => p.replaceAll("\\", "/").replaceAll("'", "'\\''");

function rodarFfmpeg(args, descricao) {
  const r = spawnSync(ffmpeg, ["-hide_banner", "-loglevel", "error", "-y", ...args], {
    encoding: "utf8",
  });
  if (r.status !== 0) {
    console.error(`\nErro ao ${descricao}:\n${r.stderr}`);
    process.exit(1);
  }
}

/** Duração de um arquivo de áudio, em segundos, lida decodificando o arquivo inteiro. */
function duracaoDoAudio(arquivo) {
  const r = spawnSync(ffmpeg, ["-hide_banner", "-i", arquivo, "-f", "null", "-"], { encoding: "utf8" });
  const tempos = [...r.stderr.matchAll(/time=(\d+):(\d+):([\d.]+)/g)];
  const ultimo = tempos.at(-1);
  if (!ultimo) throw new Error(`Não consegui ler a duração de ${arquivo}`);
  return Number(ultimo[1]) * 3600 + Number(ultimo[2]) * 60 + Number(ultimo[3]);
}

function acharAudio(n) {
  if (!fs.existsSync(AUDIOS)) return null;
  const nomes = fs.readdirSync(AUDIOS);
  const nome = nomes.find((arquivo) => {
    const m = arquivo.match(/^(\d+)\.(mp3|wav|m4a|ogg|flac)$/i);
    return m && Number(m[1]) === n;
  });
  return nome ? path.join(AUDIOS, nome) : null;
}

// 1. Áudios e durações de cada slide
const plano = [];
for (const n of slides) {
  const audio = acharAudio(n);
  if (!audio && !teste) {
    console.error(`Falta o áudio do slide ${n}: salve como video/audios/${doisDigitos(n)}.mp3`);
    process.exit(1);
  }
  const fala = audio ? duracaoDoAudio(audio) : 5;
  const extra = n === TOTAL_SLIDES ? FIM : 0;
  const duracao = Math.round((ANTES + fala + DEPOIS + extra) * FPS) / FPS;
  plano.push({ n, audio, fala, duracao });
  console.log(`Slide ${doisDigitos(n)}: fala de ${fala.toFixed(1)} s${audio ? "" : " (silêncio de teste)"}`);
}
const total = plano.reduce((soma, p) => soma + p.duracao, 0);
console.log(`Duração do vídeo: ${Math.floor(total / 60)} min ${Math.round(total % 60)} s\n`);

fs.mkdirSync(SAIDA, { recursive: true });
fs.rmSync(QUADROS, { recursive: true, force: true });
fs.mkdirSync(QUADROS, { recursive: true });

// 2. Navegador invisível, usando a placa de vídeo para o 3D ficar liso
const navegador = await chromium.launch({
  channel: "msedge",
  headless: true,
  args: ["--enable-gpu", "--ignore-gpu-blocklist", "--use-angle=d3d11"],
});
const pagina = await navegador.newPage({
  viewport: { width: LARGURA, height: ALTURA },
  deviceScaleFactor: 1,
});
const erros = [];
pagina.on("pageerror", (e) => erros.push(e.message));

try {
  await pagina.goto(`${url}#1`, { waitUntil: "networkidle" });
} catch {
  console.error(`Não consegui abrir ${url}. O site está no ar? (na pasta site: npm run dev)`);
  await navegador.close();
  process.exit(1);
}

const irPara = (n) =>
  pagina.evaluate((numero) => {
    window.location.hash = `#${numero}`;
  }, n);
const slideAtual = () => pagina.evaluate(() => Number(window.location.hash.slice(1)) || 1);

// Passa por todos os slides uma vez, para o site baixar tudo antes de gravar.
console.log("Preparando a apresentação...");
for (const { n } of plano) {
  await irPara(n);
  await pagina.waitForTimeout(1500);
}
await pagina.waitForTimeout(4500); // os botões de controle somem sozinhos

const cdp = await pagina.context().newCDPSession(pagina);

/** Grava a tela enquanto um slide fica no ar. Os quadros vão para o disco. */
async function gravarSlide({ n, duracao }) {
  if ((await slideAtual()) === n) {
    await irPara(n === 1 ? 2 : 1);
    await pagina.waitForTimeout(400);
  }
  const pasta = path.join(QUADROS, doisDigitos(n));
  fs.mkdirSync(pasta, { recursive: true });
  const quadros = [];

  const aoChegarQuadro = ({ data, metadata, sessionId }) => {
    const arquivo = path.join(pasta, `${String(quadros.length).padStart(6, "0")}.jpg`);
    fs.writeFileSync(arquivo, Buffer.from(data, "base64"));
    quadros.push({ arquivo, t: metadata.timestamp ?? Date.now() / 1000 });
    cdp.send("Page.screencastFrameAck", { sessionId }).catch(() => {});
  };

  cdp.on("Page.screencastFrame", aoChegarQuadro);
  await cdp.send("Page.startScreencast", {
    format: "jpeg",
    quality: 92,
    maxWidth: LARGURA,
    maxHeight: ALTURA,
    everyNthFrame: 1,
  });
  await pagina.waitForTimeout(200);

  const inicio = Date.now() / 1000;
  await irPara(n);
  await pagina.waitForTimeout(duracao * 1000 + 250);

  await cdp.send("Page.stopScreencast");
  cdp.off("Page.screencastFrame", aoChegarQuadro);
  return { quadros, inicio, pasta };
}

/** Transforma os quadros gravados num pedaço de vídeo com a duração exata. */
function montarPedaco({ n, duracao }, { quadros, inicio, pasta }) {
  const fim = inicio + duracao;
  const anteriores = quadros.filter((q) => q.t < inicio);
  let uteis = quadros.filter((q) => q.t >= inicio && q.t < fim);
  if (uteis.length === 0) uteis = [quadros.at(-1) ?? anteriores.at(-1)];
  if (!uteis[0]) throw new Error(`Nenhum quadro gravado no slide ${n}`);

  const linhas = [];
  uteis.forEach((q, i) => {
    const de = i === 0 ? inicio : q.t;
    const ate = i + 1 < uteis.length ? uteis[i + 1].t : fim;
    linhas.push(`file '${caminhoFfmpeg(q.arquivo)}'`, `duration ${Math.max(ate - de, 0.001).toFixed(4)}`);
  });
  linhas.push(`file '${caminhoFfmpeg(uteis.at(-1).arquivo)}'`);
  const lista = path.join(pasta, "lista.txt");
  fs.writeFileSync(lista, linhas.join("\n"));

  const pedaco = path.join(QUADROS, `video-${doisDigitos(n)}.mp4`);
  rodarFfmpeg(
    [
      "-f", "concat", "-safe", "0", "-i", lista,
      "-vf", `fps=${FPS},scale=${LARGURA}:${ALTURA},format=yuv420p`,
      "-t", duracao.toFixed(4),
      "-c:v", "libx264", "-preset", "fast", "-crf", "18", "-r", String(FPS), "-an",
      pedaco,
    ],
    `montar o vídeo do slide ${n}`,
  );
  fs.rmSync(pasta, { recursive: true, force: true });
  return { pedaco, quadrosGravados: uteis.length };
}

/** O áudio do slide com o silêncio antes e depois, na duração exata do pedaço de vídeo. */
function montarAudio({ n, audio, duracao }) {
  const saida = path.join(QUADROS, `audio-${doisDigitos(n)}.wav`);
  const entrada = audio
    ? ["-i", audio]
    : ["-f", "lavfi", "-i", "anullsrc=r=44100:cl=stereo"];
  rodarFfmpeg(
    [
      ...entrada,
      "-af", `aresample=44100,aformat=channel_layouts=stereo,adelay=${Math.round(ANTES * 1000)}:all=1,apad`,
      "-t", duracao.toFixed(4),
      "-c:a", "pcm_s16le",
      saida,
    ],
    `preparar o áudio do slide ${n}`,
  );
  return saida;
}

// 3. Grava e monta slide por slide
const pedacos = [];
for (const item of plano) {
  process.stdout.write(`Gravando o slide ${doisDigitos(item.n)} (${item.duracao.toFixed(1)} s)... `);
  const gravacao = await gravarSlide(item);
  const { pedaco, quadrosGravados } = montarPedaco(item, gravacao);
  const audio = montarAudio(item);
  pedacos.push({ video: pedaco, audio });
  console.log(`ok (${(quadrosGravados / item.duracao).toFixed(0)} quadros por segundo gravados)`);
}
await navegador.close();

// 4. Junta tudo
console.log("\nJuntando os pedaços...");
const listaVideo = path.join(QUADROS, "videos.txt");
const listaAudio = path.join(QUADROS, "audios.txt");
fs.writeFileSync(listaVideo, pedacos.map((p) => `file '${caminhoFfmpeg(p.video)}'`).join("\n"));
fs.writeFileSync(listaAudio, pedacos.map((p) => `file '${caminhoFfmpeg(p.audio)}'`).join("\n"));

const videoMudo = path.join(QUADROS, "video-mudo.mp4");
const audioInteiro = path.join(QUADROS, "audio-inteiro.wav");
rodarFfmpeg(["-f", "concat", "-safe", "0", "-i", listaVideo, "-c", "copy", videoMudo], "juntar o vídeo");
rodarFfmpeg(["-f", "concat", "-safe", "0", "-i", listaAudio, "-c", "copy", audioInteiro], "juntar o áudio");

const nomeFinal = opcoes.so ? `teste-slides-${slides.join("-")}.mp4` : "apresentacao.mp4";
const final = path.join(SAIDA, nomeFinal);
rodarFfmpeg(
  [
    "-i", videoMudo, "-i", audioInteiro,
    "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
    "-shortest", "-movflags", "+faststart",
    final,
  ],
  "juntar vídeo e áudio",
);
fs.rmSync(QUADROS, { recursive: true, force: true });

if (erros.length) console.log(`\nAvisos do site durante a gravação:\n${erros.join("\n")}`);
console.log(`\nPronto: ${final}`);
