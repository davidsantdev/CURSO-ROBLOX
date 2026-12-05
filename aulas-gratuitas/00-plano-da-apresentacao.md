# Apresentação do curso (o conteúdo grátis)

**Em uma frase:** uma apresentação de 17 slides, de 9 a 12 minutos, que mostra os 5 jogos do curso e explica como entrar, sem ensinar o passo a passo.

Ela abre no navegador, com o mesmo visual do site. Você pode apresentar ao vivo (numa live ou chamada) ou gravar a tela e publicar como vídeo.

## Como abrir

1. Abra o terminal na pasta `site`.
2. Rode `npm run dev`. Se já estiver rodando, pule este passo.
3. No navegador, abra **http://localhost:3000/apresentacao**

Quando o site estiver publicado, o endereço vai ser o do seu site com `/apresentacao` no fim. Essa página não aparece no Google.

## Teclas

| Tecla | O que faz |
| --- | --- |
| → ou espaço | Próximo slide |
| ← | Slide anterior |
| N | Mostra ou esconde a **fala sugerida** do slide |
| F | Tela cheia |
| Home / End | Primeiro / último slide |

Os botões aparecem no canto de baixo quando você mexe o mouse e somem com o mouse parado por alguns segundos, para não aparecerem na gravação. No celular, deslize o dedo para os lados.

## Os 17 slides

| N° | Slide | Para que serve |
| --- | --- | --- |
| 1 | Capa | O nome do curso e os 5 jogos |
| 2 | A ideia | "Você descreve, a IA ajuda, você entende cada linha" |
| 3 | Pedido e código | Um pedido em português e o código que a IA escreveu, sem explicar |
| 4 | Do pedido ao jogo | A animação do obby sendo construído |
| 5 | Os 5 jogos | Obby, corrida, faroeste, arena FPS e dinossauros |
| 6 | Corrida de velocidade | Herói veloz criado com IA, loops, rampas e ranking |
| 7 | Cidade do Velho Oeste | Saloon, cavalo e missões de xerife |
| 8 | Arena de blasters | FPS de laser, time contra time, sem sangue |
| 9 | Ilha dos dinossauros | Dinossauros feitos com IA, ovos e coleção |
| 10 | Personagens 3D | Como os personagens são criados com IA (dá para girar o robô) |
| 11 | O método | Pedir, entender, ajustar |
| 12 | O caminho completo | Os 12 módulos, com os jogos coloridos |
| 13 | E o dinheiro? | Monetização com honestidade, sem prometer renda |
| 14 | Para quem é | Para quem é e para quem não é |
| 15 | Para os pais | O que se aprende, como são as aulas e quem faz a compra |
| 16 | Como entrar | O que está incluído, preço, garantia e link |
| 17 | Encerramento | "Qual desses jogos você vai criar primeiro?" e o link |

Cada slide tem uma fala sugerida, que aparece com a tecla N. Ela é só um ponto de partida: fale do seu jeito.

## Duas mudanças nos temas que você pediu

- **Sonic virou "Corrida de velocidade".** O Sonic é da SEGA. Usar o personagem, o nome ou o visual dele num jogo do Roblox pode fazer o jogo ser removido e expõe o curso a processo. A ideia continua: um herói veloz, mas criado pelo próprio aluno com IA.
- **O FPS é uma arena de blasters de laser, estilo laser tag, sem sangue.** Quem paga o curso são os pais, e um jogo sem sangue tende a receber uma classificação de idade mais baixa no Roblox.

## O que trocar antes de apresentar

| O que | Onde | Como está agora |
| --- | --- | --- |
| Link do site | `site/src/apresentacao.ts`, campo `link` | "[seu site aqui]" |
| Jogos do curso | `site/src/conteudo.ts`, lista `projetos` | Os 5 jogos acima: confirme se é isso que o curso vai ensinar |
| Grade do curso | `site/src/conteudo.ts`, lista `modulos` | 12 módulos e 48 aulas, provisórios |
| Preço e parcelamento | `site/src/conteudo.ts`, `oferta` | R$ 497 ou em até 12x (provisório) |
| Nome da marca | `site/src/conteudo.ts`, `site.marca` | "Jogos com IA" (provisório) |

Quando você muda um jogo, o preço ou a grade em `conteudo.ts`, o site e a apresentação mudam juntos.

## Troque as ilustrações por vídeos reais

As cenas 3D dos jogos são **ilustrações** (maquetes feitas de blocos), e o slide avisa isso com a etiqueta "Ilustração do projeto". O que mais convence é o jogo de verdade. Quando cada jogo estiver pronto no Roblox Studio:

1. Grave de 10 a 20 segundos jogando, sem som.
2. Salve como MP4 em `site/public/videos/`, por exemplo `faroeste.mp4`.
3. Em `site/src/conteudo.ts`, no jogo, troque `video: null` por `video: "/videos/faroeste.mp4"`.

O slide passa a mostrar o vídeo, com a etiqueta "Jogo feito no Roblox Studio".

## Como gravar

O roteiro completo do vídeo, com a fala de cada slide, os tempos e uma versão curta para Shorts e Reels, está em [01-roteiro-do-video.md](01-roteiro-do-video.md).

- **Programa:** o OBS Studio (grátis) ou a Xbox Game Bar do Windows (Windows + G).
- **Antes de gravar:** aperte F para a tela cheia e deixe o mouse parado para os botões sumirem.
- **A fala sugerida** (tecla N) fica na parte de baixo da tela. Para ler sem que ela apareça no vídeo, abra a apresentação em duas janelas do mesmo navegador: uma com a fala aberta, para você, e outra em tela cheia, que é a gravada. As duas janelas andam juntas: passou o slide numa, a outra acompanha.
- **No slide 4**, se puder, troque a animação por uma demonstração rápida no Roblox Studio, mostrando o jogo funcionando sem ensinar o passo a passo.

## Cuidados com o público jovem

- A apresentação não promete dinheiro. Monetização aparece como uma possibilidade que exige um jogo bom, trabalho e tempo.
- Nenhum depoimento ou número foi inventado.
- A compra fala com o responsável: os slides 15 e 16 dizem que a compra é feita por um adulto.
- O último slide diz que o conteúdo não tem vínculo com a Roblox Corporation.
- **Lista de e-mail ou WhatsApp para avisar da apresentação:** se menores de idade forem se cadastrar, a LGPD (art. 14) exige cuidados especiais com os dados deles. Antes de criar o cadastro, revise com a skill `privacy-legal` ou com um advogado.

## Os rascunhos antigos

O roteiro da "aula 1" (o obby completo, ensinado passo a passo) e o plano das 3 aulas foram para `curso/rascunhos/`. Eles podem virar aulas do curso pago.
