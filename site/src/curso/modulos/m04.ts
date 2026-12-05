// TROCAR: conteúdo provisório; revise antes de publicar.
import type { Modulo } from "../tipos.ts";

// Os títulos aparecem no site de vendas. O id de cada aula é a chave do progresso
// dos alunos no banco: depois de publicar, não mude, mesmo que o título mude.
export const m04: Modulo = {
  id: "m04",
  numero: 4,
  titulo: "Personagens e objetos 3D com IA",
  descricao:
    "Você gera modelos 3D com IA a partir de um texto ou de um desenho, deixa o modelo leve, anima e leva para dentro do Studio.",
  cor: "verde",
  aulas: [
    {
      id: "gerar-modelos-3d-a-partir-de-texto-ou-imagem",
      titulo: "Gerar modelos 3D a partir de texto ou imagem",
      minutos: 14,
      video: null,
      resumo: "Você usa uma IA de 3D, como a Tripo, para transformar uma descrição ou um desenho em um modelo.",
      objetivos: [
        "Escrever uma boa descrição para gerar um modelo 3D",
        "Gerar um modelo a partir de um desenho ou de uma foto",
        "Escolher a melhor versão entre as que a IA gerar",
      ],
      pedidoIA:
        "Um robô simpático em estilo cartoon, com o corpo arredondado, nas cores amarelo e azul, de pé, com os braços abertos e fundo neutro.",
      tarefa: {
        titulo: "Gere o seu personagem",
        texto: "Gere um personagem ou um objeto para o seu jogo com uma IA de 3D e salve a versão de que você mais gostou.",
      },
    },
    {
      id: "limpar-e-otimizar-o-modelo",
      titulo: "Limpar e otimizar o modelo",
      minutos: 15,
      video: null,
      resumo: "Você deixa o modelo mais leve e limpo para ele não pesar no jogo, principalmente no celular.",
      objetivos: [
        "Entender o que são polígonos e por que menos polígonos deixam o jogo mais leve",
        "Reduzir os polígonos do modelo antes de exportar",
        "Conferir a escala e a posição do modelo",
      ],
      tarefa: {
        titulo: "Modelo leve",
        texto:
          "Reduza os polígonos do seu modelo e compare o antes e o depois. Anote quantos polígonos ele tinha e quantos ficaram.",
      },
    },
    {
      id: "rig-e-animacao",
      titulo: "Rig e animação",
      minutos: 15,
      video: null,
      resumo: "Você coloca um esqueleto (o rig) no modelo e cria animações simples, como andar e acenar.",
      objetivos: [
        "Entender o que é um rig e para que ele serve",
        "Gerar um rig automático para o personagem",
        "Criar uma animação curta no Animation Editor do Studio",
      ],
      tarefa: {
        titulo: "Faça o personagem acenar",
        texto: "Crie uma animação curta em que o seu personagem acena e salve a animação no Studio.",
      },
    },
    {
      id: "importar-e-usar-no-studio",
      titulo: "Importar e usar no Studio",
      minutos: 12,
      video: null,
      resumo: "Você importa o modelo no Studio com o importador 3D e usa no seu jogo.",
      objetivos: [
        "Importar arquivos FBX ou OBJ pelo importador 3D",
        "Ajustar o tamanho, a posição e a colisão do modelo",
        "Colocar o modelo no mapa e testar",
      ],
      tarefa: {
        titulo: "Leve o modelo para o jogo",
        texto: "Importe o seu modelo no Studio, coloque no mapa e teste o jogo com ele.",
      },
    },
  ],
  quiz: [
    {
      enunciado: "O que uma IA de 3D, como a Tripo, faz?",
      opcoes: [
        "Publica o jogo no Roblox",
        "Escreve a descrição do jogo",
        "Cria modelos 3D a partir de um texto ou de uma imagem",
      ],
      correta: 2,
      explicacao: "Ela transforma uma descrição ou um desenho em um modelo 3D que você ajusta e leva para o jogo.",
    },
    {
      enunciado: "Por que é bom deixar o modelo com menos polígonos?",
      opcoes: [
        "Para o jogo ficar mais leve e rodar melhor, até no celular",
        "Para o modelo mudar de cor",
        "Para o modelo ficar invisível",
      ],
      correta: 0,
      explicacao: "Cada polígono pesa um pouco. Modelos leves deixam o jogo rodar melhor, principalmente no celular.",
    },
    {
      enunciado: "O que é um rig?",
      opcoes: ["Um tipo de moeda do jogo", "Um esqueleto que deixa o modelo ser animado", "O nome de uma janela do Studio"],
      correta: 1,
      explicacao: "O rig é um esqueleto com juntas. É ele que permite mexer braços, pernas e cabeça numa animação.",
    },
    {
      enunciado: "Qual destes formatos de arquivo o importador 3D do Studio aceita?",
      opcoes: ["MP3", "PDF", "FBX"],
      correta: 2,
      explicacao: "O importador 3D do Studio aceita formatos de modelo, como FBX e OBJ.",
    },
  ],
};
