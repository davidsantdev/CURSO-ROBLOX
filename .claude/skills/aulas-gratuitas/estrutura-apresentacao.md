# Estrutura da apresentação

A ordem segue um arco simples: a ideia, a prova de que ela funciona, os jogos, o método, o caminho, a parte honesta sobre dinheiro e, por fim, como entrar. Duração falada: de 9 a 12 minutos, de 30 a 45 segundos por slide.

| N° | Tipo | Papel do slide | O que não pode faltar |
| --- | --- | --- | --- |
| 1 | `capa` | Dizer o que é e prometer os jogos | Os 5 jogos empilhados como tijolos |
| 2 | `frase` | A ideia do curso em três frases | "Você entende cada linha" em destaque |
| 3 | `ia` | Mostrar que a IA escreve Luau a partir de português | O código aparece, mas não é explicado |
| 4 | `aoVivo` | O pedido virando jogo | Etiqueta "Animação ilustrativa". Se der, troque por uma demonstração ao vivo no Studio |
| 5 | `jogos` | Os 5 jogos de uma vez | Número, nome e chamada de cada um |
| 6 a 9 | `jogo` | Um jogo por slide: corrida, faroeste, arena e dinossauros | Cena 3D ou vídeo, etiqueta de ilustração e "o que você constrói" |
| 10 | `personagens` | Personagens 3D criados com IA | Os 4 passos, sem ensinar a ferramenta |
| 11 | `metodo` | Pedir, entender, ajustar | "A IA erra. Quem entende o código percebe e conserta." |
| 12 | `grade` | O caminho completo | Os módulos dos jogos coloridos |
| 13 | `dinheiro` | Monetização com honestidade | Formas oficiais, "ninguém pode garantir", consultar o DevEx oficial |
| 14 | `paraQuem` | Para quem é e para quem não é | As duas colunas |
| 15 | `pais` | Falar com o responsável | "A compra é feita por um adulto" |
| 16 | `oferta` | Como entrar | Preço, parcelamento, garantia e link |
| 17 | `final` | Pergunta para engajar e link | Os jogos de novo, link e a frase de não vínculo com a Roblox |

O obby não tem slide próprio: ele aparece no slide 4, que é a animação do site.

## Como cada slide usa os dados

- Slides 1, 5, 6 a 9, 12 e 17 leem `projetos` e `modulos` de `conteudo.ts`. Mudou um jogo? Mude lá.
- O slide 3 usa um dos `demos` de `conteudo.ts`, pelo número em `demo`. O código precisa caber sem rolagem: até cerca de 20 linhas e 70 caracteres por linha.
- Os slides 14, 15 e 16 leem `paraQuem`, `pais`, `oferta` e `itensOferta`.
- O link dos slides 16 e 17 vem de `configApresentacao.link`, em `apresentacao.ts`.

## Fala sugerida

Cada slide tem `notas`: a fala de quem apresenta, em primeira pessoa e no tom de uma conversa com um adolescente. Ela aparece apertando N. Regras:

- de 2 a 5 frases;
- mostra o resultado e para antes do como fazer ("isso a gente faz com calma nas aulas");
- instruções para quem apresenta ficam entre parênteses, como no slide 4.

## Trocar a ilustração pelo jogo de verdade

Quando o jogo existir no Roblox Studio:

1. grave de 10 a 20 segundos de gameplay, sem som, em MP4;
2. salve em `site/public/videos/<id>.mp4`;
3. em `conteudo.ts`, no projeto, troque `video: null` por `video: "/videos/<id>.mp4"`.

O slide passa a mostrar o vídeo, com a etiqueta "Jogo feito no Roblox Studio".
