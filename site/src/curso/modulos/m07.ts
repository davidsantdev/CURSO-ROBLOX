// TROCAR: conteúdo provisório; revise antes de publicar.
import type { Modulo } from "../tipos.ts";

// Os títulos aparecem no site de vendas. O id de cada aula é a chave do progresso
// dos alunos no banco: depois de publicar, não mude, mesmo que o título mude.
// Módulo de jogo: o título repete o nome do projeto em src/conteudo.ts (projetos[].nome).
export const m07: Modulo = {
  id: "m07",
  numero: 7,
  titulo: "Projeto 2: Corrida de velocidade",
  descricao:
    "Você cria um herói veloz com IA, pistas cheias de impulsos e um cronômetro com ranking de recordes.",
  cor: "ceu",
  projeto: "corrida",
  aulas: [
    {
      id: "heroi-veloz-criado-com-ia",
      titulo: "Herói veloz criado com IA",
      minutos: 15,
      video: null,
      resumo: "Você cria o herói da corrida com uma IA de 3D e coloca ele no jogo como personagem.",
      objetivos: [
        "Gerar um herói original com IA, sem copiar personagens de outras marcas",
        "Preparar o modelo para ser o personagem do jogador",
        "Aumentar a velocidade de corrida com WalkSpeed",
      ],
      tarefa: {
        titulo: "Seu herói veloz",
        texto: "Crie um herói original para a corrida e deixe ele correr mais rápido que o normal.",
      },
    },
    {
      id: "pistas-com-impulsos-rampas-e-loops",
      titulo: "Pistas com impulsos, rampas e loops",
      minutos: 18,
      video: null,
      resumo: "Você constrói pistas com impulsos de velocidade, rampas e loops.",
      objetivos: [
        "Montar uma pista com curvas e rampas",
        "Criar um impulso que acelera quem passa por cima",
        "Testar a pista e ajustar os trechos difíceis",
      ],
      pedidoIA:
        "Escreva um script em Luau para uma peça chamada Impulso: quando um personagem passar por cima, a velocidade dele dobra por 2 segundos e depois volta ao normal. Explique cada parte em português.",
      tarefa: {
        titulo: "Pista com impulso",
        texto: "Construa uma pista com pelo menos uma rampa e dois impulsos de velocidade.",
      },
    },
    {
      id: "cronometro-e-ranking-de-recordes",
      titulo: "Cronômetro e ranking de recordes",
      minutos: 18,
      video: null,
      resumo: "Você cria um cronômetro de volta e um ranking que guarda os melhores tempos.",
      objetivos: [
        "Ligar o cronômetro na largada e parar na chegada",
        "Mostrar o tempo na tela do jogador",
        "Guardar os recordes com um OrderedDataStore",
      ],
      tarefa: {
        titulo: "Bata o seu recorde",
        texto: "Faça o cronômetro funcionar da largada até a chegada e tente bater o seu próprio recorde 3 vezes.",
      },
    },
    {
      id: "game-pass-de-velocidade",
      titulo: "Game Pass de velocidade",
      minutos: 14,
      video: null,
      resumo: "Você cria um Game Pass que dá mais velocidade e programa o jogo para reconhecer quem comprou.",
      objetivos: [
        "Criar um Game Pass no Creator Hub",
        "Conferir se o jogador tem o passe com UserOwnsGamePassAsync",
        "Dar a vantagem sem deixar o jogo injusto para quem não comprou",
      ],
      tarefa: {
        titulo: "Passe de velocidade",
        texto: "Crie um Game Pass de velocidade e programe o jogo para dar a vantagem a quem tem o passe.",
      },
    },
  ],
  quiz: [
    {
      enunciado: "Qual propriedade do Humanoid controla a velocidade com que o personagem anda?",
      opcoes: ["JumpPower", "Health", "WalkSpeed"],
      correta: 2,
      explicacao: "WalkSpeed define a velocidade de andar. O padrão do Roblox é 16.",
    },
    {
      enunciado: "Qual tipo de DataStore ajuda a montar um ranking com os melhores tempos?",
      opcoes: ["OrderedDataStore", "StarterPack", "SoundService"],
      correta: 0,
      explicacao: "O OrderedDataStore guarda números e devolve os valores já em ordem, perfeito para rankings.",
    },
    {
      enunciado: "O que é um Game Pass?",
      opcoes: [
        "Um convite para jogar com amigos",
        "Uma compra feita uma vez que dá uma vantagem permanente no jogo",
        "Uma fase extra grátis",
      ],
      correta: 1,
      explicacao: "O Game Pass é comprado com Robux uma única vez e vale para sempre naquele jogo.",
    },
    {
      enunciado: "Por que o herói da corrida precisa ser original?",
      opcoes: [
        "Porque herói original corre mais rápido",
        "Porque o Roblox não aceita personagens",
        "Porque personagens de outras marcas têm dono e usar sem permissão quebra as regras do Roblox",
      ],
      correta: 2,
      explicacao: "Personagens de filmes, jogos e desenhos têm dono. Criar o seu evita problemas e deixa o jogo com a sua cara.",
    },
  ],
};
