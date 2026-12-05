// TROCAR: conteúdo provisório; revise antes de publicar.
import type { Modulo } from "../tipos.ts";

// Os títulos aparecem no site de vendas. O id de cada aula é a chave do progresso
// dos alunos no banco: depois de publicar, não mude, mesmo que o título mude.
export const m12: Modulo = {
  id: "m12",
  numero: 12,
  titulo: "Publicar, divulgar e crescer",
  descricao:
    "Você prepara a página do jogo, divulga dentro do Roblox, acompanha os números e planeja as próximas atualizações.",
  cor: "azul",
  aulas: [
    {
      id: "icone-thumbnail-e-descricao",
      titulo: "Ícone, thumbnail e descrição",
      minutos: 12,
      video: null,
      resumo: "Você cria um ícone, thumbnails e uma descrição que dão vontade de entrar no jogo.",
      objetivos: [
        "Criar um ícone que se entende mesmo pequeno",
        "Escolher thumbnails que mostram o melhor do jogo",
        "Escrever um nome e uma descrição claros",
      ],
      tarefa: {
        titulo: "Vitrine do jogo",
        texto:
          "Atualize o ícone, coloque pelo menos 2 thumbnails e reescreva a descrição de um dos seus jogos. Depois, cole aqui o link da página do jogo.",
        pedeLink: true,
      },
    },
    {
      id: "anuncios-dentro-do-roblox",
      titulo: "Anúncios dentro do Roblox",
      minutos: 12,
      video: null,
      resumo: "Você conhece as formas de anunciar um jogo dentro do Roblox e descobre quando vale a pena.",
      objetivos: [
        "Conhecer o gerenciador de anúncios do Roblox",
        "Entender o que é um jogo patrocinado",
        "Decidir quando anunciar e quanto gastar, sempre junto com um adulto",
      ],
      tarefa: {
        titulo: "Plano de divulgação",
        texto:
          "Escreva um plano simples de divulgação: para quem é o jogo, onde divulgar e quanto você gastaria, se fosse anunciar.",
      },
    },
    {
      id: "ler-as-metricas-do-jogo",
      titulo: "Ler as métricas do jogo",
      minutos: 14,
      video: null,
      resumo: "Você aprende a ler os números do Creator Hub para entender o que os jogadores fazem no seu jogo.",
      objetivos: [
        "Achar a análise do jogo no Creator Hub",
        "Entender visitas, tempo de jogo e retenção",
        "Usar os números para decidir o que melhorar",
      ],
      tarefa: {
        titulo: "Leia os seus números",
        texto:
          "Abra a análise de um dos seus jogos e anote 3 números: visitas, tempo médio de jogo e quantos jogadores voltaram.",
      },
    },
    {
      id: "plano-de-atualizacoes",
      titulo: "Plano de atualizações",
      minutos: 10,
      video: null,
      resumo: "Você monta um plano de atualizações para o jogo continuar crescendo depois de publicado.",
      objetivos: [
        "Ouvir o que os jogadores pedem",
        "Escolher a próxima novidade com base nos números",
        "Organizar as atualizações num calendário",
      ],
      tarefa: {
        titulo: "Próximas 4 semanas",
        texto: "Monte um plano com uma novidade por semana para as próximas 4 semanas de um dos seus jogos.",
      },
    },
  ],
  quiz: [
    {
      enunciado: "O que o ícone do jogo precisa fazer?",
      opcoes: [
        "Ter o máximo de texto possível",
        "Ser fácil de entender mesmo pequeno, na lista de jogos",
        "Copiar o ícone de um jogo famoso",
      ],
      correta: 1,
      explicacao: "O ícone aparece pequeno na lista. Uma imagem clara e com contraste chama mais atenção do que muito texto.",
    },
    {
      enunciado: "O que a retenção de um jogo mede?",
      opcoes: [
        "Quantos jogadores voltam a jogar depois de um tempo",
        "Quantos Robux o jogo custou",
        "Quantas peças o mapa tem",
      ],
      correta: 0,
      explicacao: "A retenção mostra quantos jogadores voltam, por exemplo, no dia seguinte. É sinal de que o jogo está agradando.",
    },
    {
      enunciado: "Onde você acompanha os números do seu jogo?",
      opcoes: ["Na janela Explorer", "Na Toolbox", "Na análise do jogo, no Creator Hub"],
      correta: 2,
      explicacao: "O Creator Hub tem a análise de cada jogo, com visitas, tempo de jogo, retenção e ganhos.",
    },
    {
      enunciado: "Por que fazer um plano de atualizações?",
      opcoes: [
        "Para mudar o nome do jogo toda semana",
        "Porque o Roblox apaga jogos que ficam um mês sem atualização",
        "Para trazer novidades com frequência e dar aos jogadores um motivo para voltar",
      ],
      correta: 2,
      explicacao: "Novidades frequentes mantêm o jogo vivo e dão aos jogadores um motivo para voltar.",
    },
  ],
};
