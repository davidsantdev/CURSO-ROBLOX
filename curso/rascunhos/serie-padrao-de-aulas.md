# Série padrão: 3 aulas gratuitas

Use esta série como ponto de partida quando o usuário não tiver outra ideia. Cada aula entrega uma vitória completa e prepara a próxima. Ajuste nomes, duração e exemplos à grade atual em `site/src/conteudo.ts`.

O fio condutor é **um único mini-obby**, que o aluno começa na aula 1, melhora na aula 2 e publica na aula 3. Ver o próprio jogo crescer de uma aula para outra é o que dá vontade de continuar.

## Aula 1: Seu primeiro obby com IA

- **Promessa:** em 20 minutos, você tem um obby com uma plataforma que some quando alguém pisa nela.
- **O que o aluno faz:**
  1. instala o Roblox Studio e cria um mapa;
  2. coloca 3 ou 4 plataformas;
  3. pede para a IA o script da plataforma que some;
  4. cola, testa e ajusta o tempo.
- **Vitória:** jogar o próprio obby e ver a plataforma sumir.
- **Erro da IA para mostrar:** a plataforma some com qualquer peça que encosta, inclusive objetos soltos. A correção é checar se quem encostou tem um Humanoid.
- **Desafio:** mudar o tempo para a plataforma voltar e a cor dela.
- **Ponte para o curso:** "Isto é um pedaço do módulo de Luau na prática. No curso, o obby ganha fases, placar, loja e personagens próprios."
- **Gancho para a próxima aula:** mostrar o obby com checkpoints e moedas.
- **Chamada:** leve, sem venda. "Salve o projeto: na próxima aula a gente continua dele."

## Aula 2: Fazendo a IA trabalhar para você

- **Promessa:** seu obby ganha checkpoints e um placar de moedas, e você entende cada linha do código.
- **O que o aluno faz:**
  1. aprende o ciclo do curso: pedir, entender, ajustar;
  2. pede para a IA o placar de moedas (`leaderstats`);
  3. pede moedas que somam ao serem tocadas;
  4. adiciona checkpoints.
- **Vitória:** o placar aparece com o nome dele e as moedas sobem.
- **Erro da IA para mostrar:** a moeda soma várias vezes num toque só. A correção é uma trava (debounce) ou destruir a moeda.
- **Como pedir bem:** mostrar um pedido vago e um pedido bom lado a lado, e a diferença no resultado.
- **Desafio:** fazer uma moeda especial que vale 5.
- **Ponte para o curso:** apresentar o método completo e a grade (módulos 2 e 3), e mostrar rapidamente o que vem depois: progresso salvo, loja, personagens 3D.
- **Gancho para a próxima aula:** "Na próxima, seu jogo vai para o ar e seus amigos vão poder jogar."
- **Chamada:** avisar quando a inscrição abre (só se o usuário confirmar a data).

## Aula 3: Do Studio para o mundo

- **Promessa:** seu obby publicado, com link para mandar aos amigos.
- **O que o aluno faz:**
  1. dá nome, ícone e descrição ao jogo;
  2. ajusta as configurações básicas;
  3. publica e testa pelo celular.
- **Vitória:** o jogo publicado e o link na mão.
- **Mostra do caminho maior (sem ensinar tudo):**
  - um personagem 3D gerado com IA (Tripo) dentro do jogo;
  - um Game Pass simples, com a explicação honesta de como a monetização funciona e do que ela exige.
- **Ponte para o curso:** a grade completa, o projeto final, o que está incluído.
- **Chamada:** a oferta completa. Mostrar:
  - o que está incluído, o preço e as formas de pagamento;
  - a garantia de 7 dias e como pedir o reembolso;
  - a mensagem pronta para os pais (`pais.mensagem`) e o link da página.
  - Prazo ou bônus entram só se forem reais.

## Opcional: aulão ao vivo de dúvidas

Depois da aula 3, um encontro ao vivo para tirar dúvidas, ajudar quem travou e apresentar o curso. Prepare:

- a lista das dúvidas mais prováveis, com respostas curtas;
- os 3 erros mais comuns da série e como resolver;
- a apresentação da oferta em 5 minutos, no fim, e as respostas para as perguntas dos pais.
