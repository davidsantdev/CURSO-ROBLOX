/**
 * TEXTOS E CONFIGURAÇÕES DO SITE
 *
 * Tudo o que aparece na página sai deste arquivo: para mudar um texto, mude aqui.
 * Procure por "TROCAR": são dados provisórios que precisam ser preenchidos antes de publicar.
 */

export const site = {
  marca: "Jogos com IA", // TROCAR: nome provisório da marca
  titulo: "Aprenda a fazer jogos no Roblox com IA",
  subtitulo:
    "Você descreve a ideia, a IA ajuda a construir e você entende cada linha. Do primeiro bloco ao jogo publicado e monetizado.",
  descricao:
    "Curso online para criar jogos no Roblox com inteligência artificial: programação em Luau com IA, personagens 3D gerados por IA, publicação e monetização.",
  textoBotao: "Quero me inscrever",
  // TROCAR: link do checkout (Mercado Pago, por exemplo).
  // Enquanto ele não existir, os botões levam para a seção de oferta.
  linkInscricao: "#oferta",
  emailContato: "contato@seudominio.com.br", // TROCAR
  cnpj: "00.000.000/0000-00", // TROCAR
  linkTermos: "#", // TROCAR
  linkPrivacidade: "#", // TROCAR
};

/**
 * Personagem 3D que aparece no site.
 * Para usar um modelo da Tripo, siga o passo a passo em public/modelos/LEIA-ME.md.
 */
export const modelo3D = {
  // Exemplo: "/modelos/personagem.glb". Com null, aparece o robô de demonstração.
  url: null as string | null,
};

export const oferta = {
  preco: "R$ 497", // TROCAR
  parcelamento: "ou em até 12x no cartão", // TROCAR
  formasDePagamento: "Pix, cartão ou boleto",
  garantiaDias: 7,
};

export const garantiasHero = [
  "Comece sem saber programar",
  `Garantia de ${oferta.garantiaDias} dias`,
];

// TROCAR: grade provisória. Ajuste quando o curso estiver planejado.
export const modulos = [
  {
    titulo: "Primeiros passos no Roblox Studio",
    aulas: [
      "Instalar e configurar o Studio",
      "Conhecer a tela: Explorer, Propriedades e Toolbox",
      "Peças, cores e materiais",
      "Seu primeiro mapa publicado",
    ],
  },
  {
    titulo: "A IA como sua dupla de programação",
    aulas: [
      "Como pedir código para a IA do jeito certo",
      "Assistente do Roblox Studio, Claude e ChatGPT",
      "Ler, testar e corrigir o que a IA escreveu",
      "Quando não confiar na resposta da IA",
    ],
  },
  {
    titulo: "Luau na prática",
    aulas: [
      "Variáveis, funções e eventos",
      "Placar, moedas e checkpoints",
      "Portas, armadilhas e plataformas",
      "Scripts organizados, sem bagunça",
    ],
  },
  {
    titulo: "Personagens e objetos 3D com IA",
    aulas: [
      "Gerar modelos 3D a partir de texto ou imagem",
      "Limpar e otimizar o modelo",
      "Rig e animação",
      "Importar e usar no Studio",
    ],
  },
  {
    titulo: "Projeto completo: seu primeiro obby",
    aulas: [
      "Planejar as fases",
      "Construir com ajuda da IA",
      "Testar com amigos",
      "Publicar",
    ],
  },
  {
    titulo: "Interface e experiência do jogador",
    aulas: [
      "Telas, botões e menus",
      "Loja dentro do jogo",
      "Jogo que funciona bem no celular",
      "Os primeiros minutos que prendem o jogador",
    ],
  },
  {
    titulo: "Progresso salvo e motivos para voltar",
    aulas: [
      "DataStores sem perder dados",
      "Recompensas diárias",
      "Rankings",
      "Eventos e atualizações",
    ],
  },
  {
    titulo: "Monetização",
    aulas: [
      "Game Passes",
      "Developer Products",
      "Como o DevEx transforma Robux em dinheiro",
      "Preço justo para um público jovem",
    ],
  },
  {
    titulo: "Publicar, divulgar e crescer",
    aulas: [
      "Ícone, thumbnail e descrição",
      "Anúncios dentro do Roblox",
      "Ler as métricas do jogo",
      "Plano de atualizações",
    ],
  },
];

export const resumo = [
  {
    titulo: "O que é",
    texto: "Um curso online para criar jogos no Roblox com a ajuda da inteligência artificial.",
  },
  {
    titulo: "Para quem",
    texto: "Para iniciantes que querem criar o próprio jogo, mesmo sem saber programar.",
  },
  {
    titulo: "O que você leva",
    texto: `${modulos.length} módulos, um projeto completo e modelos de código prontos para adaptar.`,
  },
  {
    titulo: "Investimento",
    texto: `${oferta.preco} à vista ou parcelado, com ${oferta.garantiaDias} dias de garantia.`,
  },
];

export const etapas = [
  {
    titulo: "Monte sua base",
    texto: "Instale o Roblox Studio, conheça a tela e coloque os primeiros blocos no mapa.",
  },
  {
    titulo: "Peça para a IA programar",
    texto: "Descreva o que o jogo precisa fazer e receba o código em Luau, a linguagem do Roblox.",
  },
  {
    titulo: "Entenda e ajuste",
    texto: "Aprenda a ler o que a IA escreveu, achar erros e mudar o que quiser.",
  },
  {
    titulo: "Crie personagens 3D",
    texto: "Gere modelos com IA a partir de texto ou imagem e leve para dentro do jogo.",
  },
  {
    titulo: "Publique e monetize",
    texto: "Coloque o jogo no ar, venda passes e itens e acompanhe os números.",
  },
];

export type Demo = {
  rotulo: string;
  pedido: string;
  arquivo: string;
  codigo: string;
  notas: { linhas: [number, number]; texto: string }[];
};

// Exemplos de código Luau mostrados na seção escura. As "linhas" das notas
// apontam para a numeração do código: se mudar o código, confira as notas.
export const demos: Demo[] = [
  {
    rotulo: "Placar de moedas",
    pedido:
      "Crie um placar que mostre quantas moedas cada jogador tem. Todo mundo começa com zero.",
    arquivo: "ServerScriptService / Placar",
    codigo: [
      'local Players = game:GetService("Players")',
      "",
      "Players.PlayerAdded:Connect(function(player)",
      '\tlocal leaderstats = Instance.new("Folder")',
      '\tleaderstats.Name = "leaderstats"',
      "\tleaderstats.Parent = player",
      "",
      '\tlocal moedas = Instance.new("IntValue")',
      '\tmoedas.Name = "Moedas"',
      "\tmoedas.Value = 0",
      "\tmoedas.Parent = leaderstats",
      "end)",
    ].join("\n"),
    notas: [
      { linhas: [3, 3], texto: "Esta função roda toda vez que um jogador entra no jogo." },
      {
        linhas: [4, 6],
        texto: "Uma pasta com o nome exato leaderstats faz o Roblox mostrar os valores no placar.",
      },
      {
        linhas: [8, 11],
        texto: "Moedas é um número inteiro que começa em zero. Outros scripts podem somar moedas aqui.",
      },
    ],
  },
  {
    rotulo: "Plataforma que some",
    pedido:
      "Faça esta plataforma sumir aos poucos quando alguém pisar nela e voltar depois de 3 segundos.",
    arquivo: "Workspace / Plataforma / Sumir",
    codigo: [
      "local plataforma = script.Parent",
      "local sumindo = false",
      "",
      "plataforma.Touched:Connect(function(parte)",
      "\tif sumindo then return end",
      '\tif not parte.Parent:FindFirstChildOfClass("Humanoid") then return end',
      "",
      "\tsumindo = true",
      "\tfor i = 1, 10 do",
      "\t\tplataforma.Transparency = i / 10",
      "\t\ttask.wait(0.1)",
      "\tend",
      "\tplataforma.CanCollide = false",
      "",
      "\ttask.wait(3)",
      "\tplataforma.Transparency = 0",
      "\tplataforma.CanCollide = true",
      "\tsumindo = false",
      "end)",
    ].join("\n"),
    notas: [
      {
        linhas: [4, 6],
        texto:
          "Touched dispara quando algo encosta na plataforma. A linha 6 garante que só um personagem ativa o efeito.",
      },
      {
        linhas: [9, 13],
        texto: "Em 1 segundo, a plataforma fica transparente e deixa de ser sólida.",
      },
      {
        linhas: [15, 18],
        texto: "Depois de 3 segundos ela volta, pronta para o próximo jogador.",
      },
    ],
  },
  {
    rotulo: "Passe VIP",
    pedido: "Quem comprar o Game Pass VIP deve correr duas vezes mais rápido.",
    arquivo: "ServerScriptService / PasseVIP",
    codigo: [
      'local MarketplaceService = game:GetService("MarketplaceService")',
      'local Players = game:GetService("Players")',
      "",
      "local ID_DO_PASSE = 0 -- coloque o ID do seu Game Pass",
      "local VELOCIDADE_VIP = 32 -- o padrão do Roblox é 16",
      "",
      "local function temPasse(player)",
      "\tlocal ok, resultado = pcall(function()",
      "\t\tlocal id = player.UserId",
      "\t\treturn MarketplaceService:UserOwnsGamePassAsync(id, ID_DO_PASSE)",
      "\tend)",
      "\treturn ok and resultado",
      "end",
      "",
      "Players.PlayerAdded:Connect(function(player)",
      "\tlocal vip = temPasse(player)",
      "",
      "\tlocal function aplicar(personagem)",
      "\t\tif vip then",
      '\t\t\tpersonagem:WaitForChild("Humanoid").WalkSpeed = VELOCIDADE_VIP',
      "\t\tend",
      "\tend",
      "",
      "\tplayer.CharacterAdded:Connect(aplicar)",
      "\tif player.Character then",
      "\t\taplicar(player.Character)",
      "\tend",
      "end)",
    ].join("\n"),
    notas: [
      {
        linhas: [7, 13],
        texto:
          "UserOwnsGamePassAsync pergunta ao Roblox se o jogador comprou o passe. O pcall evita que o script quebre se a consulta falhar.",
      },
      {
        linhas: [18, 22],
        texto: "Quem tem o passe corre com velocidade 32, o dobro do padrão.",
      },
      {
        linhas: [24, 27],
        texto: "Vale para o personagem atual e para cada vez que ele renascer.",
      },
    ],
  },
];

export const passos3D = [
  "Descreva o personagem ou envie um desenho",
  "Gere o modelo 3D com IA",
  "Otimize e prepare a animação",
  "Importe no Roblox Studio e use no jogo",
];

export const paraQuem = {
  sim: [
    "Você joga Roblox e quer criar em vez de só jogar.",
    "Você nunca programou e quer começar com a ajuda da IA.",
    "Você já mexe no Studio e quer construir mais rápido.",
    "Você quer transformar um jogo em renda, com método e paciência.",
  ],
  nao: [
    "Você procura dinheiro rápido e garantido.",
    "Você espera que a IA faça tudo sozinha.",
    "Você não tem um computador para usar o Roblox Studio.",
  ],
};

export const professor = {
  nome: "[Nome do professor]", // TROCAR
  bio: "[Conte em 2 ou 3 frases quem você é, o que já criou no Roblox e por que ensina com IA.]", // TROCAR
  // TROCAR: coloque a foto em public/ e escreva o caminho, por exemplo "/professor.jpg".
  foto: null as string | null,
};

export const itensOferta = [
  `Acesso aos ${modulos.length} módulos do curso`,
  "Projeto completo de um obby, do zero à publicação",
  "Biblioteca de pedidos prontos para usar com a IA",
  "Modelos de código em Luau comentados em português",
  "Guia para criar e importar personagens 3D feitos com IA",
  "Atualizações quando o Roblox ou as ferramentas de IA mudarem", // TROCAR: confirme se vai oferecer
];

export const pais = {
  titulo: "Vai pedir para seus pais? A gente ajuda.",
  texto:
    "Se quem paga é seu pai, sua mãe ou outro responsável, mande para ele a mensagem ao lado. Ela explica o que você vai aprender e como funciona a compra.",
  fatos: [
    {
      titulo: "O que se aprende",
      texto: "Lógica de programação, design de jogos, modelagem 3D e noções de negócio.",
    },
    {
      titulo: "Como são as aulas",
      texto: "Aulas gravadas, no ritmo do aluno, assistidas no computador.", // TROCAR se houver aulas ao vivo
    },
    {
      titulo: "Quem faz a compra",
      texto: `Um adulto, com ${oferta.formasDePagamento.toLowerCase()}.`,
    },
    {
      titulo: "Se não gostar",
      texto: `São ${oferta.garantiaDias} dias de garantia, com devolução de 100% do valor.`,
    },
  ],
  mensagem: `Oi! Achei um curso online que ensina a criar jogos no Roblox usando inteligência artificial. Dá para aprender lógica de programação, modelagem 3D e como publicar um jogo. Tem ${oferta.garantiaDias} dias de garantia. Você pode dar uma olhada?`,
};

export const duvidas = [
  {
    pergunta: "Preciso saber programar?",
    resposta:
      "Não. Você começa do zero e aprende a usar a IA para escrever o código e a entender o que ela escreveu.",
  },
  {
    pergunta: "Que computador eu preciso?",
    resposta:
      "Um computador com Windows ou Mac que rode o Roblox Studio. Celular e tablet não rodam o Studio.",
  },
  {
    pergunta: "Quais ferramentas de IA vou usar? Elas são pagas?",
    resposta:
      "O Assistente do próprio Roblox Studio, IAs de conversa como Claude e ChatGPT e a Tripo para modelos 3D. Todas têm planos gratuitos para começar, e o curso mostra quando vale pagar.",
  },
  {
    pergunta: "Vou ganhar dinheiro com meu jogo?",
    resposta:
      "Ninguém pode garantir isso. Você vai aprender as formas oficiais de monetizar no Roblox e como planejar um jogo com mais chances de dar certo.",
  },
  {
    pergunta: "Menor de idade pode fazer o curso?",
    resposta: "Pode, com autorização de um responsável, que faz a compra.", // TROCAR: confirme sua política
  },
  {
    pergunta: "Por quanto tempo tenho acesso?",
    resposta: "[Defina aqui: 1 ano, 2 anos ou acesso vitalício.]", // TROCAR
  },
  {
    pergunta: "Como recebo o acesso?",
    resposta:
      "Assim que o pagamento é confirmado, você recebe por e-mail os dados para entrar na plataforma.",
  },
  {
    pergunta: "Como funciona a garantia?",
    resposta: `Você tem ${oferta.garantiaDias} dias a partir da compra para testar. Se não gostar, peça o reembolso pelo e-mail de contato e devolvemos 100% do valor.`,
  },
];
