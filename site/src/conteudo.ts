/**
 * TEXTOS E CONFIGURAÇÕES DO SITE
 *
 * Tudo o que aparece na página sai deste arquivo: para mudar um texto, mude aqui.
 * Procure por "TROCAR": são dados provisórios que precisam ser preenchidos antes de publicar.
 * A grade do curso (módulos e aulas) é a exceção: ela fica em src/curso/grade.ts.
 *
 * ATENÇÃO: este arquivo vai para o navegador (componentes Client do site importam dele).
 * Por isso ele só pode importar a grade pública (@/curso/grade), NUNCA @/curso, que traz
 * o conteúdo pago das aulas e as respostas dos quizzes.
 */

import { GRADE } from "@/curso/grade";

/**
 * TROCAR: link do checkout da Cakto. Na Cakto, abra o produto, vá em Links (ou Ofertas) e copie
 * o link do checkout, que tem a forma https://pay.cakto.com.br/XXXXXXX.
 * Enquanto estiver vazio, os botões de inscrição levam para a seção de oferta da página.
 * O passo a passo completo (webhook, e-mail, página de obrigado) está em PLATAFORMA.md.
 */
const linkCheckout: string = "";

export const site = {
  marca: "Kriazu",
  titulo: "Aprenda a fazer jogos no Roblox com IA",
  subtitulo:
    "Você descreve a ideia, a IA ajuda a construir e você entende cada linha. Do primeiro bloco ao jogo publicado e monetizado.",
  descricao:
    "Curso online para criar jogos no Roblox com inteligência artificial: programação em Luau com IA, personagens 3D gerados por IA, publicação e monetização.",
  textoBotao: "Quero me inscrever",
  textoBotaoCurto: "Inscreva-se", // aparece no cabeçalho do celular, onde falta espaço
  // Os botões passam por /comprar, que marca a compra neste navegador (para a página de
  // obrigado reconhecer quem pagou) e segue para o checkout da Cakto.
  linkInscricao: linkCheckout ? "/comprar" : "#oferta",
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
  linkCheckout,
};

export const garantiasHero = [
  "Comece sem saber programar",
  `Garantia de ${oferta.garantiaDias} dias`,
];

export type CorProjeto = "amarelo" | "azul" | "vermelho" | "verde" | "ceu";

/**
 * Uma imagem ilustrativa. As de public/imagens/roblox vêm da documentação do Roblox
 * (licença CC BY 4.0) e precisam do crédito: veja public/imagens/roblox/CREDITOS.md.
 */
export type Imagem = {
  src: string;
  /** O que a imagem mostra, para quem não enxerga a tela. */
  alt: string;
  /** Qual parte da imagem fica à mostra quando ela é cortada (CSS object-position). */
  posicao?: string;
};

export type Projeto = {
  id: "obby" | "corrida" | "faroeste" | "arena" | "dinossauros";
  nome: string;
  /** O nome dentro de uma frase, em minúsculas: "um curso com obby, corrida e faroeste". */
  nomeNaFrase: string;
  chamada: string;
  resumo: string;
  /**
   * As aulas do módulo deste jogo, tiradas de src/curso/grade.ts.
   * Também aparecem na apresentação, como "o que você constrói".
   */
  aulas: string[];
  cor: CorProjeto;
  /**
   * Vídeo curto do jogo de verdade, gravado no Roblox Studio (por exemplo "/videos/faroeste.mp4").
   * Com null, a apresentação mostra a imagem ilustrativa no lugar.
   */
  video: string | null;
  /** Imagem ilustrativa do tipo de jogo: ocupa o fundo do slide do jogo na apresentação. */
  imagem: Imagem;
  /** Uma segunda imagem, menor, com um detalhe do jogo. */
  detalhe: Imagem | null;
  /** A imagem dos cartões pequenos (lista de jogos, capa). Sem ela, vale a imagem principal. */
  miniatura?: Imagem;
};

/** Caminho de uma imagem da pasta public/imagens/roblox. */
export const roblox = (arquivo: string) => `/imagens/roblox/${arquivo}`;

// Os títulos das aulas de cada módulo do curso. Cada lista é criada uma vez só e usada
// tanto em `modulos` quanto no projeto do jogo, porque a apresentação descobre o projeto
// de um módulo comparando essas listas por referência (src/components/apresentacao/Slides.tsx).
const titulosDasAulas = GRADE.map((modulo) => modulo.aulas.map((aula) => aula.titulo));

/** Os títulos das aulas do módulo de um jogo. */
function aulasDoProjeto(id: Projeto["id"]): string[] {
  const i = GRADE.findIndex((modulo) => modulo.projeto === id);
  if (i === -1) throw new Error(`O curso não tem um módulo para o projeto "${id}".`);
  return titulosDasAulas[i];
}

// TROCAR: confirme os jogos que o curso vai construir. Eles aparecem na grade,
// na oferta e na apresentação (src/apresentacao.ts).
// Nada de personagens de outras marcas: o herói da corrida é criado pelo aluno.
export const projetos: Projeto[] = [
  {
    id: "obby",
    nome: "Obby de plataformas",
    nomeNaFrase: "obby de plataformas",
    chamada: "Seu primeiro jogo publicado.",
    resumo: "Plataformas que somem, armadilhas, checkpoints e moedas. O jogo para começar.",
    aulas: aulasDoProjeto("obby"),
    cor: "amarelo",
    video: null,
    imagem: {
      src: roblox("obby.jpg"),
      alt: "Fase de obby com plataformas coloridas, em um mapa de exemplo do Roblox",
    },
    detalhe: null,
  },
  {
    id: "corrida",
    nome: "Corrida de velocidade",
    nomeNaFrase: "corrida de velocidade",
    chamada: "Um herói veloz que você mesmo cria.",
    resumo: "Pistas com impulsos e rampas, cronômetro e um ranking de recordes para desafiar os amigos.",
    aulas: aulasDoProjeto("corrida"),
    cor: "ceu",
    video: null,
    imagem: { src: roblox("corrida.jpg"), alt: "Pista de corrida cortando um deserto de rochas vermelhas" },
    detalhe: { src: roblox("corrida-turbo.jpg"), alt: "Carro de corrida acelerando com o turbo ligado" },
    miniatura: { src: roblox("corrida-turbo.jpg"), alt: "Carro de corrida acelerando com o turbo ligado" },
  },
  {
    id: "faroeste",
    nome: "Cidade do Velho Oeste",
    nomeNaFrase: "faroeste",
    chamada: "Saloon, xerife e missões no deserto.",
    resumo: "Uma cidade de faroeste com personagens que conversam, missões e um cavalo para explorar.",
    aulas: aulasDoProjeto("faroeste"),
    cor: "vermelho",
    video: null,
    imagem: { src: roblox("faroeste.jpg"), alt: "Deserto ao pôr do sol, com árvores secas no alto das dunas" },
    detalhe: { src: roblox("faroeste-deserto.jpg"), alt: "Deserto com rochas vermelhas, cactos e uma estrada" },
  },
  {
    id: "arena",
    nome: "Arena de blasters",
    nomeNaFrase: "arena FPS",
    chamada: "FPS de laser, time contra time.",
    resumo: "Blasters de laser no estilo laser tag, rodadas e placar ao vivo. Sem sangue.",
    aulas: aulasDoProjeto("arena"),
    cor: "azul",
    video: null,
    imagem: { src: roblox("arena.jpg"), alt: "Arena com duas torres e jardins, vista de frente", posicao: "0% 50%" },
    detalhe: { src: roblox("arena-laser.jpg"), alt: "Personagem disparando um blaster de laser" },
    miniatura: { src: roblox("arena-laser.jpg"), alt: "Personagem disparando um blaster de laser" },
  },
  {
    id: "dinossauros",
    nome: "Ilha dos dinossauros",
    nomeNaFrase: "ilha dos dinossauros",
    chamada: "Uma ilha cheia de dinossauros feitos com IA.",
    resumo: "Dinossauros 3D gerados com IA que andam pela ilha, ovos para chocar e uma coleção salva.",
    aulas: aulasDoProjeto("dinossauros"),
    cor: "verde",
    video: null,
    imagem: { src: roblox("dinossauros.jpg"), alt: "Ilha com um vulcão fumegante e um navio na praia" },
    detalhe: {
      src: roblox("dinossauro-3d.jpg"),
      alt: "Modelo 3D de um réptil verde de olhos amarelos",
      posicao: "50% 22%",
    },
  },
];

/** "obby, corrida e faroeste" */
export const listaDeProjetos = new Intl.ListFormat("pt-BR", { type: "conjunction" }).format(
  projetos.map((p) => p.nomeNaFrase),
);

// A grade do curso, na ordem. Para mudar o título de um módulo ou de uma aula, mude em
// src/curso/grade.ts E no arquivo do módulo em src/curso/modulos (o curso confere os dois).
export const modulos = GRADE.map((modulo, i) => ({ titulo: modulo.titulo, aulas: titulosDasAulas[i] }));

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
    texto: `${modulos.length} módulos, ${projetos.length} jogos construídos do zero e modelos de código prontos para adaptar.`,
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
  tituloSim: "É para você se",
  sim: [
    "Você joga Roblox e quer criar em vez de só jogar.",
    "Você nunca programou e quer começar com a ajuda da IA.",
    "Você já mexe no Studio e quer construir mais rápido.",
    "Você quer transformar um jogo em renda, com método e paciência.",
  ],
  // As expectativas honestas do curso, ditas de forma positiva (sem "não é para você").
  tituloCombinado: "Combinado antes de começar",
  combinado: [
    "Ganhar dinheiro com jogo leva tempo e método. O curso mostra o caminho, sem promessa de ganho rápido.",
    "A IA é a sua dupla de criação. Quem decide, testa e entende o jogo é você.",
    "Você vai precisar de um computador com Windows ou Mac: o Roblox Studio não roda no celular.",
  ],
};


export const itensOferta = [
  `Acesso aos ${modulos.length} módulos do curso`,
  `${projetos.length} jogos construídos do zero: ${listaDeProjetos}`,
  "Biblioteca de pedidos prontos para usar com a IA",
  "Modelos de código em Luau comentados em português",
  "Guia para criar e importar personagens 3D feitos com IA",
  "Atualizações quando o Roblox ou as ferramentas de IA mudarem", // TROCAR: confirme se vai oferecer
];

export const pais = {
  titulo: "Vai pedir para seus pais? A gente ajuda.",
  texto:
    "Se quem paga é seu pai, sua mãe ou outro responsável, envie a mensagem pronta. Ela explica o que você vai aprender e como funciona a compra.",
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
      texto: `Um adulto, com ${oferta.formasDePagamento}.`,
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
      "Na hora, no Pix e no cartão: logo depois do pagamento você cria a sua senha na própria tela de confirmação, e o link de acesso também chega no seu e-mail. No boleto, o acesso sai quando o banco confirma o pagamento (até 2 dias úteis).",
  },
  {
    pergunta: "Como funciona a garantia?",
    resposta: `Você tem ${oferta.garantiaDias} dias a partir da compra para testar. Se não gostar, peça o reembolso pelo e-mail de contato e devolvemos 100% do valor.`,
  },
];
