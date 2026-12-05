// TROCAR: conteúdo provisório; revise antes de publicar.
import type { Modulo } from "../tipos.ts";

// Os títulos aparecem no site de vendas. O id de cada aula é a chave do progresso
// dos alunos no banco: depois de publicar, não mude, mesmo que o título mude.
export const m06: Modulo = {
  id: "m06",
  numero: 6,
  titulo: "Interface, celular e progresso salvo",
  descricao:
    "Você cria telas e botões, deixa o jogo bom de jogar no celular e salva o progresso de cada jogador.",
  cor: "ceu",
  aulas: [
    {
      id: "telas-botoes-e-uma-loja-dentro-do-jogo",
      titulo: "Telas, botões e uma loja dentro do jogo",
      minutos: 18,
      video: null,
      resumo: "Você monta telas com botões e textos e cria uma lojinha simples dentro do jogo.",
      objetivos: [
        "Criar uma ScreenGui com Frame, TextLabel e TextButton",
        "Fazer um botão abrir e fechar uma janela",
        "Montar uma loja que troca moedas por itens",
      ],
      pedidoIA:
        "Escreva um LocalScript em Luau para um TextButton chamado BotaoLoja: ao clicar, ele mostra ou esconde um Frame chamado Loja, que está na mesma ScreenGui. Explique cada linha em português.",
      tarefa: {
        titulo: "Botão da loja",
        texto: "Crie um botão que abre e fecha uma janela de loja com pelo menos 2 itens e o preço de cada um em moedas.",
      },
    },
    {
      id: "jogo-que-funciona-bem-no-celular",
      titulo: "Jogo que funciona bem no celular",
      minutos: 14,
      video: null,
      resumo: "Você ajusta a interface e os controles para o jogo ficar bom em telas pequenas.",
      objetivos: [
        "Usar Scale em vez de Offset para a interface se adaptar à tela",
        "Testar o jogo no emulador de aparelhos do Studio",
        "Deixar os botões grandes o bastante para o dedo",
      ],
      tarefa: {
        titulo: "Teste no celular",
        texto:
          "Abra o jogo no emulador do Studio como se fosse um celular e um tablet e ajuste o que ficou cortado ou pequeno demais.",
      },
    },
    {
      id: "datastores-salvar-o-progresso-sem-perder-dados",
      titulo: "DataStores: salvar o progresso sem perder dados",
      minutos: 20,
      video: null,
      resumo: "Você usa DataStores para guardar moedas e progresso, mesmo depois que o jogador sai do jogo.",
      objetivos: [
        "Entender o que é um DataStore e quando usar",
        "Salvar quando o jogador sai e carregar quando ele entra",
        "Usar pcall para o jogo não quebrar se o salvamento falhar",
      ],
      pedidoIA:
        "Escreva um script de servidor em Luau que salve as moedas do jogador num DataStore quando ele sair do jogo e carregue de volta quando ele entrar. Use pcall para tratar erros e explique cada parte em português.",
      tarefa: {
        titulo: "Moedas que não somem",
        texto:
          "Salve as moedas do placar num DataStore. Saia do jogo, entre de novo e confira se as moedas continuam lá.",
      },
    },
    {
      id: "recompensas-diarias-e-motivos-para-voltar",
      titulo: "Recompensas diárias e motivos para voltar",
      minutos: 12,
      video: null,
      resumo: "Você cria uma recompensa diária e outras ideias para os jogadores quererem voltar.",
      objetivos: [
        "Guardar a data da última recompensa de cada jogador",
        "Dar a recompensa só uma vez por dia",
        "Pensar em metas e novidades que fazem o jogador voltar",
      ],
      tarefa: {
        titulo: "Bônus do dia",
        texto: "Crie um bônus de moedas que cada jogador pode pegar uma vez por dia.",
      },
    },
  ],
  quiz: [
    {
      enunciado: "Onde ficam as telas que aparecem para cada jogador quando ele entra no jogo?",
      opcoes: ["No Workspace", "No StarterGui", "No Lighting"],
      correta: 1,
      explicacao: "O que está no StarterGui é copiado para a tela de cada jogador quando ele entra.",
    },
    {
      enunciado:
        "Para a interface se adaptar a telas de tamanhos diferentes, o que é melhor usar no tamanho e na posição?",
      opcoes: ["Scale", "Offset", "Transparency"],
      correta: 0,
      explicacao: "Scale usa a proporção da tela, então a interface acompanha o tamanho dela. Offset usa pixels fixos.",
    },
    {
      enunciado: "Para que serve um DataStore?",
      opcoes: [
        "Para deixar o jogo mais bonito",
        "Para criar peças novas",
        "Para guardar os dados do jogador de uma partida para a outra",
      ],
      correta: 2,
      explicacao: "O DataStore guarda informações, como moedas e fases, para elas continuarem lá quando o jogador voltar.",
    },
    {
      enunciado: "Por que usar pcall ao salvar ou carregar dados?",
      opcoes: [
        "Para salvar duas vezes mais rápido",
        "Porque o salvamento pode falhar, e o pcall evita que o script inteiro quebre",
        "Porque sem pcall o jogo não abre",
      ],
      correta: 1,
      explicacao: "Pedidos ao DataStore podem falhar de vez em quando. O pcall segura o erro e deixa você tentar de novo.",
    },
  ],
};
