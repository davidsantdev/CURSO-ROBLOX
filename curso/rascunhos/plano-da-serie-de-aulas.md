# Plano das aulas grátis

**Em uma frase:** três aulas gravadas, de 20 a 30 minutos cada. O aluno começa um obby na aula 1, melhora esse mesmo obby na aula 2 e publica o jogo na aula 3. A inscrição no curso é apresentada no fim da aula 3.

Ver o próprio jogo crescer de uma aula para a outra é o que dá vontade de continuar. Cada aula entrega uma vitória completa: quem nunca comprar o curso também sai com algo funcionando.

## Decisões que ainda são suas

| Item | O que usei por enquanto | O que falta decidir |
| --- | --- | --- |
| Formato | 3 aulas gravadas | Se prefere um aulão único ao vivo |
| Onde as aulas ficam | `[TROCAR: link]` nos textos | YouTube não listado, página no site ou grupo |
| Quando a inscrição abre | Nada sobre data nos textos | Data real (só entra se for verdade) |
| Intervalo entre as aulas | Sugestão: uma aula a cada 2 dias | Datas de lançamento |
| Quem grava | "o professor" | Nome do professor (está como TROCAR no site) |
| Qual IA aparece | Claude, ChatGPT ou o Assistente do Studio | Escolher uma e usar a mesma nas 3 aulas |

## As três aulas

### Aula 1: Seu primeiro obby com IA (pronta: [aula-1-primeiro-obby.md](aula-1-primeiro-obby.md))

- **Promessa:** em 20 minutos, um obby com plataformas que somem quando alguém pisa nelas.
- **Vitória:** jogar o próprio obby e cair quando a plataforma some.
- **Erro mostrado:** o script sem "trava" faz a plataforma piscar e voltar antes da hora.
- **Desafio:** mudar o tempo e a cor; duplicar a plataforma (o script vai junto).
- **Ponte:** módulos 1, 2 e 3 do curso.
- **Chamada:** leve. Salvar o projeto e assistir à aula 2.

### Aula 2: Fazendo a IA trabalhar para você

- **Promessa:** o obby ganha checkpoints e um placar de moedas com o nome do aluno.
- **O que o aluno faz:** aprende o ciclo do curso (pedir, entender, ajustar), cria o placar (`leaderstats`), as moedas e os checkpoints.
- **Erro mostrado:** a moeda soma várias vezes num toque só. A correção é a mesma ideia de trava da aula 1, e isso reforça o aprendizado.
- **Como pedir bem:** um pedido vago e um pedido bom, lado a lado, com a diferença no resultado.
- **Desafio:** uma moeda especial que vale 5.
- **Ponte:** o método completo e a grade. Mostrar rapidamente o que vem depois: progresso salvo, loja e personagens 3D.
- **Chamada:** leve. Assistir à aula 3. Se a data da inscrição estiver confirmada, avisar.

### Aula 3: Do Studio para o mundo

- **Promessa:** o obby publicado, com um link para mandar aos amigos.
- **O que o aluno faz:** dá nome, ícone e descrição ao jogo, publica e testa pelo celular.
- **Mostra do caminho maior (sem ensinar tudo):**
  - um personagem 3D gerado com IA (Tripo) dentro do jogo;
  - um Game Pass simples, com a explicação honesta de como a monetização funciona e do que ela exige.
- **Chamada:** a oferta completa, falando com o aluno e com o responsável:
  - o que está incluído, o preço e as formas de pagamento;
  - a garantia de 7 dias;
  - a mensagem pronta para os pais.
- **Atenção:** os passos para publicar e deixar um jogo público mudam com frequência (configurações de privacidade e o questionário de classificação de conteúdo). Confira na documentação oficial do Roblox na semana da gravação.

## Fatos do curso usados nas aulas (vindos do site)

- 9 módulos e 36 aulas.
- Garantia de 7 dias, com devolução de 100% do valor.
- Preço: R$ 497 ou em até 12x no cartão. **Provisório**: está como TROCAR no site. Só aparece na aula 3.
- Pagamento por Pix, cartão ou boleto.
- A mensagem pronta para os pais é a mesma do site.

Se algum desses fatos mudar no site (`site/src/conteudo.ts`), atualize a aula 3 antes de gravar.

## Cuidados com o público jovem

- Nenhuma aula promete dinheiro. Monetização é uma possibilidade que exige um jogo bom, trabalho e tempo.
- Nenhum depoimento ou número inventado. Enquanto não houver alunos, a prova é a própria aula funcionando.
- A chamada de compra fala com o responsável, que é quem paga.
- **Lista de e-mail ou WhatsApp para avisar das aulas:** se menores de idade forem se cadastrar, a LGPD (art. 14) exige cuidados especiais com os dados deles. Antes de criar a página de cadastro, vale revisar com a skill `privacy-legal` ou com um advogado.

## Preparação geral antes de gravar

- Uma conta Roblox só para gravação, sem dados pessoais visíveis.
- Roblox Studio atualizado. Os nomes de botões citados nas aulas (Home, Part, Explorer, Properties, Play) são os da interface em inglês: confira na versão atual e ajuste a fala se mudaram.
- O resultado final de cada aula pronto e salvo, para mostrar na abertura.
- Todo o código testado no Studio. Ele foi escrito com cuidado, mas ainda não foi rodado no Studio.

## Andamento

- [x] Plano da série
- [x] Aula 1 escrita
- [ ] Aula 2 (escrevo quando você aprovar o plano)
- [ ] Aula 3
- [ ] Página de cadastro para as aulas grátis no site
