// TROCAR: conteúdo provisório; revise antes de publicar.
import type { Modulo } from "../tipos.ts";

// Os títulos aparecem no site de vendas. O id de cada aula é a chave do progresso
// dos alunos no banco: depois de publicar, não mude, mesmo que o título mude.
// Módulo de jogo: o título repete o nome do projeto em src/conteudo.ts (projetos[].nome).
export const m08: Modulo = {
  id: "m08",
  numero: 8,
  titulo: "Projeto 3: Cidade do Velho Oeste",
  descricao:
    "Você monta uma cidade de faroeste com a ajuda da IA, com personagens que conversam, missões e um cavalo para explorar.",
  cor: "vermelho",
  projeto: "faroeste",
  aulas: [
    {
      id: "montar-a-cidade-no-deserto-com-a-ia",
      titulo: "Montar a cidade no deserto com a IA",
      minutos: 16,
      video: null,
      resumo: "Você usa a IA para planejar e construir a cidade: saloon, xerifado, estábulo e o deserto em volta.",
      objetivos: [
        "Pedir à IA um plano da cidade com as construções principais",
        "Criar o chão do deserto com o editor de terreno do Studio",
        "Montar as construções e organizar tudo em pastas",
      ],
      pedidoIA:
        "Me ajude a planejar uma pequena cidade de faroeste para um jogo do Roblox. Liste as construções principais, o que o jogador faz em cada uma e como elas ficam em volta de uma rua central.",
      tarefa: {
        titulo: "Sua cidade no deserto",
        texto:
          "Construa a rua principal da cidade com pelo menos 3 construções: um saloon, o xerifado e mais uma da sua escolha.",
      },
    },
    {
      id: "personagens-que-conversam-e-dao-missoes",
      titulo: "Personagens que conversam e dão missões",
      minutos: 18,
      video: null,
      resumo: "Você cria moradores que conversam com o jogador e passam missões.",
      objetivos: [
        "Colocar personagens do jogo (NPCs) na cidade",
        "Mostrar falas com um ProximityPrompt e uma caixa de diálogo",
        "Fazer um NPC entregar uma missão ao jogador",
      ],
      tarefa: {
        titulo: "Um morador falante",
        texto: "Coloque na cidade um NPC que cumprimenta o jogador e conta uma missão quando ele chega perto.",
      },
    },
    {
      id: "missoes-de-xerife-e-recompensas",
      titulo: "Missões de xerife e recompensas",
      minutos: 18,
      video: null,
      resumo: "Você programa missões com objetivo, progresso e recompensa no fim.",
      objetivos: [
        "Guardar em que missão cada jogador está",
        "Mostrar o objetivo da missão na tela",
        "Dar moedas quando a missão termina",
      ],
      tarefa: {
        titulo: "Primeira missão",
        texto: "Crie uma missão em que o jogador encontra 3 objetos perdidos pela cidade e ganha moedas no fim.",
      },
    },
    {
      id: "cavalo-para-explorar-o-mapa",
      titulo: "Cavalo para explorar o mapa",
      minutos: 16,
      video: null,
      resumo: "Você cria um cavalo que o jogador monta para explorar o deserto mais rápido.",
      objetivos: [
        "Fazer o jogador montar no cavalo com um assento",
        "Fazer o cavalo andar com os controles do jogador",
        "Animar o cavalo enquanto ele anda",
      ],
      tarefa: {
        titulo: "Passeio a cavalo",
        texto: "Coloque na cidade um cavalo que o jogador pode montar e usar para chegar ao deserto.",
      },
    },
  ],
  quiz: [
    {
      enunciado: "Qual ferramenta do Studio ajuda a criar o chão de areia e as dunas do deserto?",
      opcoes: ["A janela Output", "O editor de terreno", "O Game Pass"],
      correta: 1,
      explicacao: "O editor de terreno cria e pinta o chão do mapa, com areia, pedras, água e montanhas.",
    },
    {
      enunciado: "O que é um NPC?",
      opcoes: ["Um personagem que o jogo controla, e não um jogador", "Um tipo de Robux", "Um jogador que saiu do jogo"],
      correta: 0,
      explicacao: "NPC vem do inglês non-player character: um personagem do jogo que nenhum jogador controla.",
    },
    {
      enunciado: 'Qual objeto mostra um aviso como "Aperte E para conversar" quando o jogador chega perto?',
      opcoes: ["SpawnLocation", "Decal", "ProximityPrompt"],
      correta: 2,
      explicacao:
        "O ProximityPrompt aparece quando o jogador está perto e avisa o script quando ele aperta a tecla ou toca na tela.",
    },
    {
      enunciado: "O que uma boa missão precisa ter?",
      opcoes: ["Muito texto para ler", "Um objetivo claro e uma recompensa no fim", "Nenhuma explicação"],
      correta: 1,
      explicacao: "O jogador precisa entender o que fazer e saber o que ganha. Isso dá vontade de completar a missão.",
    },
  ],
};
