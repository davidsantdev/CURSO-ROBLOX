// TROCAR: conteúdo provisório; revise antes de publicar.
import type { Modulo } from "../tipos.ts";

// Os títulos aparecem no site de vendas. O id de cada aula é a chave do progresso
// dos alunos no banco: depois de publicar, não mude, mesmo que o título mude.
export const m11: Modulo = {
  id: "m11",
  numero: 11,
  titulo: "Monetização",
  descricao: "Você conhece as formas oficiais de ganhar Robux com o seu jogo e aprende a cobrar de um jeito justo.",
  cor: "amarelo",
  aulas: [
    {
      id: "game-passes",
      titulo: "Game Passes",
      minutos: 14,
      video: null,
      resumo: "Você cria Game Passes, compras feitas uma vez que dão uma vantagem permanente no jogo.",
      objetivos: [
        "Criar um Game Pass e definir o preço em Robux",
        "Oferecer a compra dentro do jogo com PromptGamePassPurchase",
        "Dar a vantagem a quem comprou",
      ],
      pedidoIA:
        "Escreva um LocalScript em Luau para um botão que abre a compra de um Game Pass com MarketplaceService:PromptGamePassPurchase. Deixe o ID do passe numa variável no começo do script e explique cada linha em português.",
      tarefa: {
        titulo: "Seu primeiro passe",
        texto: "Crie um Game Pass para um dos seus jogos e um botão que abre a compra dentro do jogo.",
      },
    },
    {
      id: "developer-products",
      titulo: "Developer Products",
      minutos: 14,
      video: null,
      resumo: "Você cria Developer Products, itens que podem ser comprados várias vezes, como pacotes de moedas.",
      objetivos: [
        "Entender a diferença entre Developer Product e Game Pass",
        "Tratar a compra no servidor com ProcessReceipt",
        "Entregar o item só depois de a compra ser confirmada",
      ],
      tarefa: {
        titulo: "Pacote de moedas",
        texto: "Crie um Developer Product que dá 100 moedas e faça uma compra de teste no Studio.",
      },
    },
    {
      id: "como-o-devex-transforma-robux-em-dinheiro",
      titulo: "Como o DevEx transforma Robux em dinheiro",
      minutos: 10,
      video: null,
      resumo: "Você entende o DevEx, o programa oficial do Roblox que troca Robux ganhos com jogos por dinheiro.",
      objetivos: [
        "Entender o que é o DevEx e quem pode participar",
        "Saber que existem idade mínima e uma quantidade mínima de Robux para trocar",
        "Conferir as regras atuais no site oficial do Roblox",
      ],
      tarefa: {
        titulo: "Pesquise as regras",
        texto: "Com um adulto, leia a página oficial do DevEx e anote as regras principais para participar.",
      },
    },
    {
      id: "preco-justo-para-um-publico-jovem",
      titulo: "Preço justo para um público jovem",
      minutos: 10,
      video: null,
      resumo: "Você aprende a definir preços que respeitam quem joga, sem criar compras que pressionam.",
      objetivos: [
        "Comparar os preços de itens parecidos em outros jogos",
        "Evitar vantagens que deixam o jogo injusto para quem não paga",
        "Evitar truques que pressionam o jogador a comprar",
      ],
      tarefa: {
        titulo: "Tabela de preços",
        texto: "Monte uma tabela com os itens que você quer vender, o preço de cada um e por que esse preço é justo.",
      },
    },
  ],
  quiz: [
    {
      enunciado: "Qual é a diferença entre Game Pass e Developer Product?",
      opcoes: [
        "Os dois são iguais",
        "O Game Pass é comprado uma vez; o Developer Product pode ser comprado várias vezes",
        "O Developer Product é sempre grátis",
      ],
      correta: 1,
      explicacao:
        "O Game Pass é uma vantagem permanente. O Developer Product serve para itens que acabam, como moedas, e pode ser comprado de novo.",
    },
    {
      enunciado: "Qual função do MarketplaceService trata, no servidor, a compra de um Developer Product?",
      opcoes: ["PlayerAdded", "Touched", "ProcessReceipt"],
      correta: 2,
      explicacao: "O ProcessReceipt recebe cada compra. O item só deve ser entregue quando a compra é confirmada ali.",
    },
    {
      enunciado: "O que é o DevEx?",
      opcoes: [
        "O programa oficial do Roblox que troca Robux ganhos por dinheiro",
        "Um Game Pass especial",
        "Um tipo de anúncio",
      ],
      correta: 0,
      explicacao: "Pelo DevEx, criadores que cumprem as regras do programa trocam os Robux ganhos com os jogos por dinheiro.",
    },
    {
      enunciado: "Qual destas atitudes é justa com um público jovem?",
      opcoes: [
        "Mostrar um cronômetro falso dizendo que a oferta vai acabar",
        "Deixar claro o que cada compra dá, sem pressionar",
        "Esconder o preço até o último clique",
      ],
      correta: 1,
      explicacao: "Compras claras e sem pressão respeitam quem joga e criam confiança no seu jogo.",
    },
  ],
};
