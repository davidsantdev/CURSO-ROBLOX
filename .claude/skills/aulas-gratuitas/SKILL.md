---
name: aulas-gratuitas
description: Cria e revisa o conteúdo gratuito do curso "Aprenda a fazer jogos no Roblox com IA". Esse conteúdo é uma apresentação em slides (texto em site/src/apresentacao.ts, aberta em /apresentacao) que mostra os jogos do curso e deixa a pessoa com vontade de se inscrever, sem ensinar o passo a passo. A skill escreve e ajusta os slides, a fala sugerida de cada slide e as cenas 3D ilustrativas dos jogos. Também faz o roteiro de vídeo ou de live da apresentação e as mensagens de divulgação. Use quando o usuário falar em aula grátis, aulas gratuitas, aulão, apresentação do curso, aula de lançamento, pré-lançamento, CPL, isca, vídeo de vendas, conteúdo para atrair alunos ou deixar as pessoas animadas para comprar ou assinar o curso.
---

# Conteúdo gratuito do curso: a apresentação

O conteúdo grátis do curso **"Aprenda a fazer jogos no Roblox com IA"** é uma **apresentação**, não uma aula. O usuário decidiu assim em 05/12/2026: "não podemos entregar tudo pois a pessoa não vai querer comprar".

A apresentação tem um trabalho só: **mostrar o que o curso constrói e dar vontade de entrar**.

## O princípio: mostrar o resultado, guardar o caminho

| Mostrar | Guardar para o curso pago |
| --- | --- |
| Os jogos prontos (cenas 3D ou vídeos) e o que cada um tem | O passo a passo para construir cada jogo |
| Um pedido para a IA e o código que ela devolveu, por alguns segundos | A explicação linha por linha do código |
| O nome do método (pedir, entender, ajustar) | Como aplicar o método em cada caso |
| A grade completa e os nomes das aulas | O conteúdo das aulas |
| Que dá para monetizar, pelas formas oficiais | Como montar os passes e produtos |

Se um slide começa a ensinar ("primeiro clique aqui, depois cole isto"), ele saiu do formato. Corte e deixe a frase "isso a gente faz com calma nas aulas".

**Tom da fala:** conversa de amigo, um pouco informal ("relaxa", "beleza?", "dá pra"), porque a maior parte do público é criança. O usuário escreveu a abertura (fala do slide 1) assim de propósito: mantenha o jeito dele e ajuste só o que for exagero ou promessa.

## Onde fica cada coisa

| O quê | Arquivo |
| --- | --- |
| Textos dos slides e fala sugerida (N durante a apresentação) | `site/src/apresentacao.ts` |
| Jogos do curso, grade, preço, garantia, oferta, pais | `site/src/conteudo.ts` (a apresentação lê daqui) |
| Visual de cada tipo de slide | `site/src/components/apresentacao/Slides.tsx` |
| Navegação, teclado, notas, tela cheia | `site/src/components/apresentacao/Apresentacao.tsx` |
| Cenas 3D dos jogos (maquetes de blocos) | `site/src/components/3d/kits.ts` e `CenaProjeto.tsx` |
| Plano para o usuário (como apresentar, gravar e o que trocar) | `aulas-gratuitas/00-plano-da-apresentacao.md` |
| Roteiro do vídeo (fala, tempos, versão curta, divulgação) | `aulas-gratuitas/01-roteiro-do-video.md` |
| Vídeo com voz do ElevenLabs: texto da voz, áudios e montagem | `video/` (texto em `roteiro-elevenlabs.md`, áudios em `audios/01.mp3` a `17.mp3`, montagem com `npm run gravar`, que grava cada slide pelo tempo do seu áudio) |

Mudou a fala de um slide? Atualize as três versões juntas: `notas` em `apresentacao.ts`, `01-roteiro-do-video.md` e `video/roteiro-elevenlabs.md`.

A ordem dos slides e o papel de cada um estão em [estrutura-apresentacao.md](estrutura-apresentacao.md).

## Fluxo de trabalho

1. **Leia os fatos.** Abra `site/src/conteudo.ts` e `site/src/apresentacao.ts` antes de mudar qualquer coisa. Use só o que está lá. Itens com `TROCAR` são provisórios: se um slide depende deles (preço, link, jogos), avise o usuário.
2. **Mude o texto no arquivo certo.** Um fato do curso (preço, jogos, grade) muda em `conteudo.ts`. O site e a apresentação acompanham juntos. Uma frase de slide ou fala muda em `apresentacao.ts`.
3. **Novo tipo de slide:** acrescente o tipo na união `Slide` em `apresentacao.ts`, o componente em `Slides.tsx` e o `case` em `SlideAtual`. As medidas usam `cqw` (porcentagem da largura do slide), nunca `px` ou `rem`, para o slide escalar inteiro.
4. **Novo jogo:** acrescente em `projetos` (`conteudo.ts`), crie o kit em `kits.ts` (peças em cima do chão de 7 x 5) e um slide `{ tipo: "jogo", projeto: "<id>" }`.
5. **Confira.** Dentro de `site/`, rode `npx tsc --noEmit`, `npx eslint src` e `npx next build`. Abra `http://localhost:3000/apresentacao` e passe por todos os slides. Antes de mostrar ao usuário, tire uma foto de cada slide: nenhum texto pode ficar cortado ou vazar do slide.
6. **Revise com o checklist** do fim deste arquivo.

## Os jogos do curso

São 5 jogos, em ordem de dificuldade: obby, corrida de velocidade, faroeste, arena FPS e ilha dos dinossauros. A lista completa está em `projetos`, em `conteudo.ts`.

- **Nada de personagens ou marcas de outras empresas** (Sonic, Mario, Pokémon, Minecraft, Fortnite...), nem nos slides, nem nas falas, nem nos jogos. O usuário pediu "algo tipo Sonic", e isso virou uma corrida de velocidade com um herói que o aluno cria com IA. O gênero pode ser inspiração; o personagem, o nome e o visual de outra empresa não. Um jogo de Roblox com personagem de terceiros pode ser removido e expõe o curso a processo.
- **FPS sem sangue:** blasters de laser, estilo laser tag. O público é jovem, e quem paga são os pais.

## Regras que nunca podem ser quebradas

- **Ilustração é sempre marcada.** As cenas 3D são maquetes, não o jogo real: o slide mostra "Ilustração do projeto" ou "Animação ilustrativa". Quando o usuário tiver um vídeo do jogo de verdade, ele entra no campo `video` do projeto e a etiqueta muda sozinha.
- **Nenhuma promessa de renda.** Nada de "fique rico", "ganhe X por mês", prints de ganhos ou "renda passiva". Monetização aparece como possibilidade que exige um bom jogo, trabalho e tempo. As regras do DevEx mudam: mande consultar a página oficial em vez de citar números.
- **Nada inventado.** Sem depoimentos, números de alunos, resultados ou avaliações que não existem.
- **Escassez e urgência só se forem verdade.** Prazo, vagas ou bônus entram só se o usuário confirmar que existem.
- **A compra fala com o responsável.** O público tem menores de idade. A apresentação convida o aluno a mostrar o curso para os pais e diz que a compra é feita por um adulto. Nunca pressione uma criança a comprar. Se o usuário quiser direcionar anúncios para menores de 12 anos, recomende revisar com um advogado (publicidade dirigida a crianças tem regras próprias no Brasil). Para dados de menores, ofereça a skill `privacy-legal:use-case-triage`.
- **Roblox não é parceiro.** Pode citar Roblox e Roblox Studio pelo nome, sem logotipo oficial e sem sugerir vínculo. O último slide e as descrições de vídeo terminam com: "Este conteúdo não tem vínculo com a Roblox Corporation."

## Divulgação

Quando o usuário for gravar ou publicar a apresentação, gere:

- título do vídeo (até 60 caracteres, com os jogos);
- descrição (3 a 5 linhas e a frase de não vínculo com a Roblox);
- ideia de thumbnail (uma cena de jogo e no máximo 4 palavras);
- lembrete por e-mail (assunto e 3 frases) e por WhatsApp (até 3 frases).

Para uma sequência de e-mails completa, sugira `marketing:email-sequence`; para posts, `marketing:content-creation`. Se a skill `hormozi-offer-audit:audit` estiver instalada, ofereça rodá-la na apresentação pelo caminho de "lead magnet". Aplique só as correções que respeitam as regras acima.

## Checklist

Responda sim ou não antes de entregar. Corrija tudo o que for "não".

1. A apresentação mostra os jogos e o resultado, sem ensinar o passo a passo?
2. Todo jogo citado aparece em `projetos` e na grade, com os mesmos nomes?
3. Toda cena que não é o jogo real está marcada como ilustração?
4. Nenhum personagem, nome ou visual de outra empresa?
5. Nenhuma promessa de renda, dado inventado ou urgência falsa?
6. A compra fala com o responsável, e a frase de não vínculo com a Roblox está no fim?
7. Os fatos (preço, garantia, módulos, jogos) batem com `site/src/conteudo.ts`?
8. A linguagem serve para um aluno de 12 anos e não constrange um adulto?
9. Nenhum texto fica cortado nos slides (conferido com fotos)?
10. `tsc`, `eslint` e `next build` passam?
