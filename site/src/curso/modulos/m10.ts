// TROCAR: conteúdo provisório; revise antes de publicar.
import type { Modulo } from "../tipos.ts";

// Os títulos aparecem no site de vendas. O id de cada aula é a chave do progresso
// dos alunos no banco: depois de publicar, não mude, mesmo que o título mude.
// Módulo de jogo: o título repete o nome do projeto em src/conteudo.ts (projetos[].nome).
export const m10: Modulo = {
  id: "m10",
  numero: 10,
  titulo: "Projeto 5: Ilha dos dinossauros",
  descricao:
    "Você cria uma ilha com dinossauros 3D feitos com IA, que andam sozinhos, nascem de ovos e ficam salvos numa coleção.",
  cor: "verde",
  projeto: "dinossauros",
  aulas: [
    {
      id: "dinossauros-3d-gerados-com-ia",
      titulo: "Dinossauros 3D gerados com IA",
      minutos: 16,
      video: null,
      resumo: "Você gera dinossauros com uma IA de 3D e prepara os modelos para o jogo.",
      objetivos: [
        "Escrever descrições para gerar dinossauros diferentes",
        "Deixar os modelos leves para caberem muitos dinossauros na ilha",
        "Importar os dinossauros no Studio",
      ],
      pedidoIA:
        "Um dinossauro filhote em estilo cartoon, verde-claro com manchas amarelas, olhos grandes e simpáticos, de pé sobre as quatro patas, com fundo neutro.",
      tarefa: {
        titulo: "Suas primeiras espécies",
        texto: "Gere e importe pelo menos 2 dinossauros diferentes para a sua ilha.",
      },
    },
    {
      id: "criaturas-que-andam-sozinhas-pela-ilha",
      titulo: "Criaturas que andam sozinhas pela ilha",
      minutos: 18,
      video: null,
      resumo: "Você programa os dinossauros para passear pela ilha, desviando dos obstáculos.",
      objetivos: [
        "Mover uma criatura com Humanoid:MoveTo",
        "Escolher destinos aleatórios dentro da ilha",
        "Usar o PathfindingService para desviar de obstáculos",
      ],
      tarefa: {
        titulo: "Dinossauro passeador",
        texto: "Faça um dinossauro andar até pontos aleatórios da ilha sem ficar preso nas pedras.",
      },
    },
    {
      id: "chocar-ovos-e-montar-sua-colecao",
      titulo: "Chocar ovos e montar sua coleção",
      minutos: 16,
      video: null,
      resumo: "Você cria ovos que chocam dinossauros sorteados e uma coleção para o jogador ver o que já conseguiu.",
      objetivos: [
        "Sortear qual dinossauro sai de cada ovo, com chances diferentes",
        "Mostrar ao jogador as chances de cada dinossauro",
        "Mostrar a coleção numa tela",
      ],
      tarefa: {
        titulo: "Ovo surpresa",
        texto:
          "Crie um ovo que, ao ser chocado com moedas do jogo, sorteia um entre 3 dinossauros e mostra as chances de cada um.",
      },
    },
    {
      id: "salvar-o-progresso-de-cada-jogador",
      titulo: "Salvar o progresso de cada jogador",
      minutos: 14,
      video: null,
      resumo: "Você salva a coleção de dinossauros de cada jogador para ela continuar lá na próxima vez.",
      objetivos: [
        "Guardar a coleção como uma tabela no DataStore",
        "Carregar a coleção quando o jogador entra",
        "Salvar também quando o servidor fecha, com BindToClose",
      ],
      tarefa: {
        titulo: "Coleção salva",
        texto: "Salve a coleção de dinossauros. Saia do jogo, entre de novo e confira se todos continuam lá.",
      },
    },
  ],
  quiz: [
    {
      enunciado: "Qual função faz um personagem com Humanoid andar até um ponto?",
      opcoes: ["Destroy", "MoveTo", "Clone"],
      correta: 1,
      explicacao: "Humanoid:MoveTo faz o personagem caminhar até a posição que você escolher.",
    },
    {
      enunciado: "Para que serve o PathfindingService?",
      opcoes: ["Para mudar a cor do céu", "Para vender itens", "Para calcular um caminho que desvia de obstáculos"],
      correta: 2,
      explicacao: "Ele calcula uma rota até o destino, contornando paredes, pedras e buracos.",
    },
    {
      enunciado: "Num ovo que sorteia dinossauros, o que é justo com o jogador?",
      opcoes: [
        "Mostrar as chances de cada dinossauro antes de chocar",
        "Esconder as chances",
        "Mudar as chances sem avisar",
      ],
      correta: 0,
      explicacao: "Mostrar as chances deixa o jogador decidir sabendo o que pode ganhar. É o jeito honesto de fazer sorteios.",
    },
    {
      enunciado: "Quando o servidor vai fechar, qual função ajuda a salvar os dados de quem ainda está no jogo?",
      opcoes: ["task.wait", "print", "game:BindToClose"],
      correta: 2,
      explicacao: "O BindToClose roda antes de o servidor desligar e dá tempo de salvar o progresso de todos.",
    },
  ],
};
