// TROCAR: conteúdo provisório; revise antes de publicar.
import type { Modulo } from "../tipos.ts";

// Os títulos aparecem no site de vendas. O id de cada aula é a chave do progresso
// dos alunos no banco: depois de publicar, não mude, mesmo que o título mude.
export const m02: Modulo = {
  id: "m02",
  numero: 2,
  titulo: "A IA como sua dupla de programação",
  descricao:
    "Você aprende a pedir código para a IA com clareza, a testar o que ela entrega e a perceber quando a resposta está errada.",
  cor: "azul",
  aulas: [
    {
      id: "como-pedir-codigo-para-a-ia-do-jeito-certo",
      titulo: "Como pedir código para a IA do jeito certo",
      minutos: 12,
      video: null,
      resumo: "Você aprende a montar um pedido claro, dizendo o que o jogo precisa fazer e onde o código vai ficar.",
      objetivos: [
        "Descrever o que o script precisa fazer, passo a passo",
        "Dizer para a IA onde o script vai ficar no Studio",
        "Pedir explicações em português junto com o código",
      ],
      pedidoIA:
        "Escreva um script em Luau para o Roblox Studio. Ele vai ficar dentro de uma peça chamada Lava. Quando um jogador encostar na peça, a vida dele deve zerar. Explique em português o que cada parte do código faz.",
      tarefa: {
        titulo: "Reescreva um pedido vago",
        texto:
          'Transforme o pedido "faz um jogo legal" em um pedido claro, dizendo o que deve acontecer, onde e quando. Depois, teste o novo pedido com uma IA.',
      },
    },
    {
      id: "assistente-do-roblox-studio-claude-e-chatgpt",
      titulo: "Assistente do Roblox Studio, Claude e ChatGPT",
      minutos: 14,
      video: null,
      resumo: "Você conhece as IAs que vai usar no curso e descobre em que cada uma ajuda mais.",
      objetivos: [
        "Abrir o Assistente dentro do Roblox Studio",
        "Usar uma IA de conversa, como Claude ou ChatGPT, para tirar dúvidas e gerar código",
        "Escolher a ferramenta certa para cada tarefa",
      ],
      tarefa: {
        titulo: "Compare duas IAs",
        texto:
          "Com um adulto junto, faça o mesmo pedido de código para o Assistente do Studio e para uma IA de conversa. Anote qual resposta ficou mais fácil de entender.",
      },
    },
    {
      id: "ler-testar-e-corrigir-o-que-a-ia-escreveu",
      titulo: "Ler, testar e corrigir o que a IA escreveu",
      minutos: 15,
      video: null,
      resumo: "Você testa o código da IA no Studio, lê as mensagens de erro e pede a correção do jeito certo.",
      objetivos: [
        "Abrir a janela Saída (Output) para ver as mensagens de erro",
        "Achar a linha do erro e entender o que a mensagem diz",
        "Mandar o erro de volta para a IA e pedir a correção",
      ],
      pedidoIA:
        "Este script do Roblox deu o erro abaixo na janela Output. Explique em português o que o erro quer dizer e me mostre só a parte que precisa mudar.\n\n[cole aqui o script]\n\n[cole aqui o erro]",
      tarefa: {
        titulo: "Conserte um erro",
        texto:
          'Apague um "end" de um script de propósito, rode o jogo, leia a mensagem na janela Output e corrija com a ajuda da IA.',
      },
    },
    {
      id: "quando-nao-confiar-na-resposta-da-ia",
      titulo: "Quando não confiar na resposta da IA",
      minutos: 10,
      video: null,
      resumo: "Você aprende a desconfiar com método: a IA erra, inventa funções e às vezes sugere coisas arriscadas.",
      objetivos: [
        "Perceber quando a IA inventa uma função que não existe",
        "Conferir a resposta na documentação oficial do Roblox",
        "Proteger a sua conta: nada de senhas ou dados pessoais nos pedidos",
      ],
      tarefa: {
        titulo: "Pegue a IA no erro",
        texto:
          "Peça para a IA explicar uma função do Roblox e confira a resposta na documentação oficial, em create.roblox.com/docs. Anote se ela acertou.",
      },
    },
  ],
  quiz: [
    {
      enunciado: "Qual destes pedidos para a IA é mais claro?",
      opcoes: [
        "Faz um script legal",
        "Crie um script em Luau para uma peça que zera a vida de quem encostar nela",
        "Me ajuda com o jogo",
      ],
      correta: 1,
      explicacao: "Um bom pedido diz o que o código faz, onde ele fica e o que deve acontecer.",
    },
    {
      enunciado: "A IA te deu um código e apareceu um erro na janela Output. O que você faz?",
      opcoes: [
        "Apago o jogo e começo de novo",
        "Ignoro o erro",
        "Leio o erro, vejo a linha indicada e mando o erro para a IA explicar",
      ],
      correta: 2,
      explicacao:
        "A mensagem de erro diz o que deu errado e em qual linha. Com ela, você e a IA acham a correção mais rápido.",
    },
    {
      enunciado: "Em qual linguagem são escritos os scripts do Roblox?",
      opcoes: ["Python", "Luau", "JavaScript"],
      correta: 1,
      explicacao: "O Roblox usa Luau, uma linguagem criada a partir do Lua.",
    },
    {
      enunciado: "O que você nunca deve colocar num pedido para a IA?",
      opcoes: ["A sua senha ou dados pessoais", "O nome da peça do jogo", "O que o script precisa fazer"],
      correta: 0,
      explicacao: "Senhas e dados pessoais são só seus. A IA não precisa deles para ajudar com o código.",
    },
  ],
};
