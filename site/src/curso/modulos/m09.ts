// TROCAR: conteúdo provisório; revise antes de publicar.
import type { Modulo } from "../tipos.ts";

// Os títulos aparecem no site de vendas. O id de cada aula é a chave do progresso
// dos alunos no banco: depois de publicar, não mude, mesmo que o título mude.
// Módulo de jogo: o título repete o nome do projeto em src/conteudo.ts (projetos[].nome).
export const m09: Modulo = {
  id: "m09",
  numero: 9,
  titulo: "Projeto 4: Arena de blasters",
  descricao: "Você cria uma arena de laser tag em primeira pessoa, com times, rodadas e placar ao vivo. Sem sangue.",
  cor: "azul",
  projeto: "arena",
  aulas: [
    {
      id: "blaster-de-laser-em-primeira-pessoa",
      titulo: "Blaster de laser em primeira pessoa",
      minutos: 20,
      video: null,
      resumo: "Você cria um blaster de laser em primeira pessoa, com cada disparo conferido pelo servidor.",
      objetivos: [
        "Travar a câmera em primeira pessoa",
        "Criar uma ferramenta (Tool) de blaster",
        "Usar um RemoteEvent para o servidor conferir cada disparo",
      ],
      pedidoIA:
        "Escreva o código em Luau de um blaster de laser para o Roblox: um LocalScript dentro de uma Tool envia a direção do disparo por um RemoteEvent, e um script no servidor faz um raycast e tira 25 de vida de quem for atingido. Explique cada parte em português.",
      tarefa: {
        titulo: "Primeiro disparo",
        texto: "Faça o blaster disparar um laser visível e tirar vida de um boneco de teste.",
      },
    },
    {
      id: "times-rodadas-e-renascimento",
      titulo: "Times, rodadas e renascimento",
      minutos: 18,
      video: null,
      resumo: "Você divide os jogadores em dois times e organiza a partida em rodadas.",
      objetivos: [
        "Criar times com o serviço Teams",
        "Fazer cada time renascer na sua base",
        "Começar e terminar as rodadas com um tempo certo",
      ],
      tarefa: {
        titulo: "Dois times",
        texto: "Crie os times Azul e Vermelho, cada um com a sua base de renascimento, e uma rodada de 3 minutos.",
      },
    },
    {
      id: "placar-ao-vivo",
      titulo: "Placar ao vivo",
      minutos: 14,
      video: null,
      resumo: "Você mostra os pontos de cada time na tela, atualizados durante a partida.",
      objetivos: [
        "Guardar os pontos de cada time no servidor",
        "Atualizar a tela de todos os jogadores com os pontos",
        "Anunciar o time vencedor no fim da rodada",
      ],
      tarefa: {
        titulo: "Placar na tela",
        texto: "Mostre os pontos dos dois times no topo da tela e anuncie quem venceu quando a rodada acabar.",
      },
    },
    {
      id: "mapas-equilibrados-para-os-dois-times",
      titulo: "Mapas equilibrados para os dois times",
      minutos: 12,
      video: null,
      resumo: "Você desenha mapas justos, em que nenhum time começa com vantagem.",
      objetivos: [
        "Espelhar o mapa para os dois lados ficarem iguais",
        "Criar coberturas e caminhos alternativos",
        "Testar o mapa e ajustar os pontos fortes demais",
      ],
      tarefa: {
        titulo: "Arena espelhada",
        texto: "Construa uma arena com os dois lados iguais, coberturas e pelo menos dois caminhos até a base do outro time.",
      },
    },
  ],
  quiz: [
    {
      enunciado: "Por que o servidor deve conferir cada disparo?",
      opcoes: [
        "Para o laser ficar colorido",
        "Para evitar trapaças, porque o que vem do aparelho do jogador pode ser alterado",
        "Porque o servidor joga sozinho",
      ],
      correta: 1,
      explicacao: "O aparelho do jogador pode ser modificado por trapaceiros. Quem decide se o disparo acertou é o servidor.",
    },
    {
      enunciado: "Qual objeto leva uma mensagem do aparelho do jogador para o servidor?",
      opcoes: ["RemoteEvent", "PointLight", "Sound"],
      correta: 0,
      explicacao: "O RemoteEvent manda mensagens entre o aparelho do jogador e o servidor, nos dois sentidos.",
    },
    {
      enunciado: "Qual serviço do Roblox organiza os jogadores em times?",
      opcoes: ["Lighting", "SoundService", "Teams"],
      correta: 2,
      explicacao: "O serviço Teams guarda os times. Cada jogador fica num time, e as bases podem ser ligadas a um time.",
    },
    {
      enunciado: "O que deixa uma arena equilibrada?",
      opcoes: [
        "Um time começa mais perto do centro",
        "Só um lado tem coberturas",
        "Os dois lados oferecem as mesmas chances",
      ],
      correta: 2,
      explicacao: "Num mapa equilibrado, ganhar depende de como o time joga, e não de onde ele começou.",
    },
  ],
};
