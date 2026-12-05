// TROCAR: conteúdo provisório; revise antes de publicar.
import type { Modulo } from "../tipos.ts";

// Os títulos aparecem no site de vendas. O id de cada aula é a chave do progresso
// dos alunos no banco: depois de publicar, não mude, mesmo que o título mude.
export const m01: Modulo = {
  id: "m01",
  numero: 1,
  titulo: "Primeiros passos no Roblox Studio",
  descricao:
    "Você instala o Roblox Studio, aprende onde fica cada coisa na tela e coloca no ar o seu primeiro mapa.",
  cor: "amarelo",
  aulas: [
    {
      id: "instalar-e-configurar-o-studio",
      titulo: "Instalar e configurar o Studio",
      minutos: 10,
      video: null,
      resumo: "Você deixa o Roblox Studio instalado, entra com a sua conta e abre o primeiro projeto.",
      objetivos: [
        "Baixar e instalar o Roblox Studio no Windows ou no Mac",
        "Entrar com a sua conta do Roblox",
        "Criar um projeto novo a partir de um modelo pronto",
      ],
      tarefa: {
        titulo: "Abra o seu primeiro projeto",
        texto: "Crie um projeto novo com o modelo Baseplate e salve com um nome que tenha a sua cara.",
      },
    },
    {
      id: "conhecer-a-tela-explorer-propriedades-e-toolbox",
      titulo: "Conhecer a tela: Explorer, Propriedades e Toolbox",
      minutos: 12,
      video: null,
      resumo: "Você descobre para que serve cada janela do Studio e onde achar o que precisa.",
      objetivos: [
        "Usar o Explorer para ver tudo o que existe no jogo",
        "Mudar o tamanho, a cor e outros detalhes de uma peça na janela Propriedades",
        "Buscar modelos prontos na Toolbox",
      ],
      tarefa: {
        titulo: "Explore as janelas",
        texto: "Coloque um modelo da Toolbox no mapa, ache esse modelo no Explorer e mude uma propriedade dele.",
      },
    },
    {
      id: "pecas-cores-e-materiais",
      titulo: "Peças, cores e materiais",
      minutos: 14,
      video: null,
      resumo: "Você cria peças, muda a cor e o material delas e usa a propriedade Anchored para nada cair.",
      objetivos: [
        "Criar, mover, girar e redimensionar peças",
        "Trocar a cor e o material de uma peça",
        "Ancorar peças com a propriedade Anchored para elas não caírem",
      ],
      tarefa: {
        titulo: "Monte uma pequena construção",
        texto: "Construa uma casinha ou uma torre com pelo menos 10 peças, usando 3 cores e 2 materiais diferentes.",
      },
    },
    {
      id: "seu-primeiro-mapa-publicado",
      titulo: "Seu primeiro mapa publicado",
      minutos: 12,
      video: null,
      resumo: "Você testa o mapa no Studio e publica no Roblox para jogar de verdade.",
      objetivos: [
        "Testar o mapa no Studio com o botão Jogar",
        "Publicar o projeto no Roblox com um nome e uma descrição",
        "Abrir o jogo publicado fora do Studio",
      ],
      tarefa: {
        titulo: "Publique o seu mapa",
        texto: "Publique o mapa no Roblox e cole aqui o link da página do jogo.",
        pedeLink: true,
      },
    },
  ],
  quiz: [
    {
      enunciado: "Em que aparelho o Roblox Studio funciona?",
      opcoes: ["No celular", "No videogame", "No computador com Windows ou Mac"],
      correta: 2,
      explicacao:
        "O Roblox Studio só roda em computador, com Windows ou Mac. No celular dá para jogar, mas não para criar.",
    },
    {
      enunciado: "Qual janela mostra a lista de tudo o que existe no seu jogo?",
      opcoes: ["Explorer", "Toolbox", "Propriedades"],
      correta: 0,
      explicacao: "O Explorer mostra todas as partes do jogo organizadas como uma árvore de pastas.",
    },
    {
      enunciado: "Para que serve a janela Propriedades?",
      opcoes: [
        "Para conversar com outros jogadores",
        "Para ver e mudar os detalhes da peça selecionada, como cor e tamanho",
        "Para comprar Robux",
      ],
      correta: 1,
      explicacao:
        "Na janela Propriedades você muda o que a peça selecionada tem: cor, tamanho, material, transparência e muito mais.",
    },
    {
      enunciado: "O que acontece com uma peça que está com Anchored ligado?",
      opcoes: [
        "Ela some quando o jogo começa",
        "Ela vira um personagem",
        "Ela fica parada no lugar, mesmo sem nada embaixo",
      ],
      correta: 2,
      explicacao: "Com Anchored ligado, a física não move a peça: ela fica parada onde você colocou.",
    },
  ],
};
