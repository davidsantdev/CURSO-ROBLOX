// TROCAR: conteúdo provisório; revise antes de publicar.
import type { Modulo } from "../tipos.ts";

// Os títulos aparecem no site de vendas. O id de cada aula é a chave do progresso
// dos alunos no banco: depois de publicar, não mude, mesmo que o título mude.
export const m03: Modulo = {
  id: "m03",
  numero: 3,
  titulo: "Luau na prática",
  descricao:
    "Você aprende o básico de Luau com o que vai aparecer nos seus jogos: placar, moedas, portas e armadilhas.",
  cor: "vermelho",
  aulas: [
    {
      id: "variaveis-funcoes-e-eventos",
      titulo: "Variáveis, funções e eventos",
      minutos: 16,
      video: null,
      resumo:
        "Você entende as três peças de quase todo script: variáveis guardam valores, funções fazem ações e eventos avisam quando algo acontece.",
      objetivos: [
        "Criar variáveis com local e mudar o valor delas",
        "Escrever uma função e chamar ela quando precisar",
        "Ligar uma função a um evento com Connect",
      ],
      pedidoIA:
        "Explique, para quem está começando, o que são variáveis, funções e eventos em Luau. Use como exemplo uma peça do Roblox que muda de cor quando alguém encosta nela.",
      tarefa: {
        titulo: "Peça que muda de cor",
        texto: "Faça uma peça mudar para uma cor aleatória toda vez que alguém encostar nela, usando o evento Touched.",
      },
    },
    {
      id: "placar-moedas-e-checkpoints",
      titulo: "Placar, moedas e checkpoints",
      minutos: 18,
      video: null,
      resumo:
        "Você cria um placar com moedas que aparecem na lista de jogadores e checkpoints que guardam o ponto de volta.",
      objetivos: [
        "Criar a pasta leaderstats para mostrar valores no placar",
        "Fazer moedas que somam pontos quando o jogador pega",
        "Criar checkpoints que mudam o lugar onde o jogador renasce",
      ],
      tarefa: {
        titulo: "Moedas no mapa",
        texto: "Espalhe 5 moedas pelo mapa. Cada uma deve somar 1 no placar e sumir quando for pega.",
      },
    },
    {
      id: "portas-armadilhas-e-plataformas",
      titulo: "Portas, armadilhas e plataformas",
      minutos: 16,
      video: null,
      resumo: "Você programa as peças que dão vida a um mapa: portas que abrem, armadilhas e plataformas que se mexem.",
      objetivos: [
        "Abrir uma porta deixando a peça transparente e sem colisão",
        "Criar uma armadilha que zera a vida do personagem",
        "Mover uma plataforma de um lado para o outro com TweenService",
      ],
      pedidoIA:
        "Escreva um script em Luau para uma plataforma ancorada que vai e volta 10 studs para a direita, sem parar, usando TweenService. Explique cada linha em português.",
      tarefa: {
        titulo: "Um corredor de desafios",
        texto: "Monte um corredor com uma porta que abre, uma armadilha de lava e uma plataforma que se mexe.",
      },
    },
    {
      id: "scripts-organizados-sem-bagunca",
      titulo: "Scripts organizados, sem bagunça",
      minutos: 12,
      video: null,
      resumo: "Você deixa os scripts organizados, com nomes claros e no lugar certo, para achar tudo depois.",
      objetivos: [
        "Saber a diferença entre Script, LocalScript e ModuleScript",
        "Guardar os scripts do servidor no ServerScriptService",
        "Dar nomes claros a scripts, peças e variáveis",
      ],
      tarefa: {
        titulo: "Arrume a casa",
        texto:
          "Renomeie os scripts do seu mapa com nomes que digam o que eles fazem e escreva um comentário no começo de cada um explicando para que ele serve.",
      },
    },
  ],
  quiz: [
    {
      enunciado: "Para que serve uma variável?",
      opcoes: ["Para apagar o jogo", "Para guardar um valor e usar depois", "Para mudar a cor do céu sozinha"],
      correta: 1,
      explicacao: "Uma variável guarda um valor, como um número ou uma peça, com um nome para você usar depois.",
    },
    {
      enunciado: "Qual evento dispara quando algo encosta numa peça?",
      opcoes: ["Touched", "Started", "Opened"],
      correta: 0,
      explicacao: "O evento Touched dispara quando outra peça, como o pé de um personagem, encosta na peça.",
    },
    {
      enunciado: "Qual é o nome da pasta que faz os valores aparecerem no placar do Roblox?",
      opcoes: ["placar", "PlayerData", "leaderstats"],
      correta: 2,
      explicacao: "Uma pasta chamada exatamente leaderstats dentro do jogador faz o Roblox mostrar os valores dela no placar.",
    },
    {
      enunciado: "Onde roda um Script comum, que não é um LocalScript?",
      opcoes: ["Só no aparelho de um jogador", "No servidor", "Em lugar nenhum"],
      correta: 1,
      explicacao: "Script roda no servidor e vale para todos. LocalScript roda no aparelho de cada jogador.",
    },
  ],
};
