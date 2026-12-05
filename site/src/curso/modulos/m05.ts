// TROCAR: conteúdo provisório; revise antes de publicar.
import type { Modulo } from "../tipos.ts";

// Os títulos aparecem no site de vendas. O id de cada aula é a chave do progresso
// dos alunos no banco: depois de publicar, não mude, mesmo que o título mude.
// Módulo de jogo: o título repete o nome do projeto em src/conteudo.ts (projetos[].nome).
export const m05: Modulo = {
  id: "m05",
  numero: 5,
  titulo: "Projeto 1: Obby de plataformas",
  descricao:
    "Você planeja, constrói, testa e publica um obby completo, com plataformas que somem, armadilhas e checkpoints.",
  cor: "amarelo",
  projeto: "obby",
  aulas: [
    {
      id: "planejar-as-fases",
      titulo: "Planejar as fases",
      minutos: 10,
      video: null,
      resumo: "Você planeja as fases do obby antes de construir, da mais fácil para a mais difícil.",
      objetivos: [
        "Desenhar o caminho do obby dividido em fases",
        "Aumentar a dificuldade aos poucos",
        "Escolher um tema e as cores do jogo",
      ],
      tarefa: {
        titulo: "Plano do obby",
        texto: "Desenhe no papel ou no computador as 5 primeiras fases do seu obby, com um desafio diferente em cada uma.",
      },
    },
    {
      id: "plataformas-que-somem-armadilhas-e-checkpoints",
      titulo: "Plataformas que somem, armadilhas e checkpoints",
      minutos: 20,
      video: null,
      resumo: "Você constrói as fases com plataformas que somem, armadilhas de lava e checkpoints.",
      objetivos: [
        "Fazer plataformas que somem e voltam",
        "Criar armadilhas que mandam o jogador de volta ao checkpoint",
        "Colocar um checkpoint no começo de cada fase",
      ],
      pedidoIA:
        "Escreva um script em Luau para um checkpoint de obby. A peça é um SpawnLocation chamado Checkpoint: quando o jogador encostar nela, ela vira o novo ponto de renascimento dele. Explique cada parte em português.",
      tarefa: {
        titulo: "Construa 5 fases",
        texto:
          "Construa as 5 fases que você planejou, com pelo menos uma plataforma que some, uma armadilha e um checkpoint em cada fase.",
      },
    },
    {
      id: "testar-com-amigos",
      titulo: "Testar com amigos",
      minutos: 10,
      video: null,
      resumo: "Você chama outras pessoas para jogar, observa onde elas travam e ajusta as fases.",
      objetivos: [
        "Testar o jogo com mais de um jogador no Studio",
        "Observar onde os jogadores travam ou desistem",
        "Ajustar as fases difíceis ou fáceis demais",
      ],
      tarefa: {
        titulo: "Teste com alguém",
        texto:
          "Peça para alguém da família ou um amigo jogar o seu obby. Anote 3 coisas que você vai mudar depois do teste.",
      },
    },
    {
      id: "publicar-o-primeiro-jogo",
      titulo: "Publicar o primeiro jogo",
      minutos: 12,
      video: null,
      resumo: "Você publica o obby com nome, descrição e ícone e compartilha o link.",
      objetivos: [
        "Publicar o jogo e configurar o nome e a descrição",
        "Escolher um ícone que chame atenção",
        "Compartilhar o link do jogo",
      ],
      tarefa: {
        titulo: "Seu primeiro jogo no ar",
        texto: "Publique o obby e cole aqui o link da página do jogo.",
        pedeLink: true,
      },
    },
  ],
  quiz: [
    {
      enunciado: "Qual é a melhor forma de organizar a dificuldade de um obby?",
      opcoes: [
        "Começar pela fase mais difícil",
        "Começar fácil e ficar mais difícil aos poucos",
        "Deixar todas as fases iguais",
      ],
      correta: 1,
      explicacao:
        "Começar fácil ajuda o jogador a aprender. Depois, a dificuldade sobe aos poucos e o jogo continua divertido.",
    },
    {
      enunciado: "Para que serve um checkpoint no obby?",
      opcoes: [
        "Para o jogador voltar dali, e não do começo, quando cair",
        "Para dar Robux ao jogador",
        "Para deixar o jogo mais rápido",
      ],
      correta: 0,
      explicacao: "O checkpoint guarda o ponto de volta. Quem cai renasce no último checkpoint que tocou.",
    },
    {
      enunciado: "Por que testar o jogo com outras pessoas?",
      opcoes: [
        "Porque o Roblox exige 100 testes",
        "Para apagar as fases antigas",
        "Para descobrir onde os jogadores travam e melhorar o jogo",
      ],
      correta: 2,
      explicacao: "Quem nunca viu o jogo mostra problemas que você não percebe, como uma fase difícil demais.",
    },
    {
      enunciado:
        "Uma plataforma que some precisa deixar o personagem passar enquanto está invisível. Qual propriedade controla isso?",
      opcoes: ["Anchored", "CanCollide", "Material"],
      correta: 1,
      explicacao: "Com CanCollide desligado, o personagem atravessa a peça. Transparente e sem colisão, ela parece ter sumido.",
    },
  ],
};
