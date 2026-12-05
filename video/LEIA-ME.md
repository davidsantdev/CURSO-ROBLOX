# Vídeo da apresentação

Nesta pasta fica tudo do vídeo de apresentação do curso.

| O quê | Onde |
| --- | --- |
| Texto da voz, para colar no ElevenLabs | `roteiro-elevenlabs.md` |
| Os áudios gerados (`01.mp3` a `17.mp3`) | `audios/` |
| O vídeo pronto | `saida/apresentacao.mp4` |
| A ferramenta que grava e monta o vídeo | `ferramentas/gravar-video.mjs` |

## Como o vídeo é montado

1. O site precisa estar no ar: na pasta `site`, rode `npm run dev`.
2. Nesta pasta, rode `npm install` uma vez e depois `npm run gravar`.
3. A ferramenta abre a apresentação num navegador invisível. Cada slide fica na tela pelo tempo do seu áudio, com uma pequena pausa antes e depois da fala.
4. Tudo vira um MP4 em 1920x1080, com a voz: `saida/apresentacao.mp4`.

Mudou uma fala? Gere de novo só aquele áudio, salve com o mesmo número e rode `npm run gravar` outra vez.

Para testar alguns slides sem ter todos os áudios: `npm run gravar -- --teste --so=1,6,8`. Os slides sem áudio ficam 5 segundos em silêncio.
