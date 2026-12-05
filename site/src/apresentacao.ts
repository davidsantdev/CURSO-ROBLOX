/**
 * TEXTOS DA APRESENTAÇÃO DO CURSO (endereço: /apresentacao)
 *
 * Cada item da lista "slides" é um slide, na ordem em que aparece.
 * "notas" é a fala sugerida para quem apresenta: aparece apertando N durante a apresentação.
 * Preço, garantia, módulos e jogos vêm de src/conteudo.ts: mude lá, e a apresentação acompanha.
 *
 * A apresentação mostra o curso, não ensina o passo a passo. Esse fica para as aulas.
 */

import { oferta, passos3D, projetos, roblox, site, type Imagem, type Projeto } from "@/conteudo";

export const configApresentacao = {
  titulo: `Apresentação | ${site.titulo}`,
  // TROCAR: o endereço do site, para aparecer nos slides de oferta e final.
  link: "[seu site aqui]",
  aviso: "Este conteúdo não tem vínculo com a Roblox Corporation.",
  /** Aparece em cima de cada imagem da documentação do Roblox. */
  seloImagem: "Imagem ilustrativa · Roblox Creator Hub",
  seloImagens: "Imagens ilustrativas · Roblox Creator Hub",
  /** Crédito completo das imagens (licença CC BY 4.0), no último slide. */
  creditoImagens:
    "Imagens ilustrativas: Roblox Creator Hub, da Roblox Corporation, sob a licença CC BY 4.0, com cortes e ajustes.",
};

type Base = {
  /** Nome curto do slide, mostrado nas notas como "Próximo: ...". */
  rotulo: string;
  notas: string;
};

export type Passo = { titulo: string; texto: string };

/**
 * Uma etapa do slide "Do pedido ao jogo". Ela aparece "aos" tantos segundos depois que o slide
 * entra, junto com a fala do vídeo. Sem imagem, a etapa mostra o pedido para a IA.
 */
export type Etapa = { titulo: string; imagem: Imagem | null; aos: number };

export type Slide = Base &
  (
    | { tipo: "capa"; etiqueta: string; titulo: string; texto: string }
    | { tipo: "frase"; linhas: string[] }
    | { tipo: "ia"; titulo: string; texto: string; demo: number }
    | { tipo: "aoVivo"; titulo: string; texto: string; demo: number; etapas: Etapa[] }
    | { tipo: "jogos"; titulo: string; texto: string }
    | { tipo: "jogo"; projeto: Projeto["id"] }
    | { tipo: "personagens"; titulo: string; texto: string; passos: string[]; imagem: Imagem }
    | { tipo: "metodo"; titulo: string; passos: Passo[]; destaque: string }
    | { tipo: "grade"; titulo: string }
    | { tipo: "dinheiro"; titulo: string; texto: string; itens: Passo[]; aviso: string }
    | { tipo: "paraQuem"; titulo: string }
    | { tipo: "pais"; titulo: string; texto: string }
    | { tipo: "oferta"; titulo: string }
    | { tipo: "final"; titulo: string; texto: string }
  );

const numeroDoProjeto = (id: Projeto["id"]) => projetos.findIndex((p) => p.id === id) + 1;

export const slides: Slide[] = [
  {
    tipo: "capa",
    rotulo: "Capa",
    etiqueta: "Apresentação do curso",
    titulo: site.titulo,
    texto: `Os ${projetos.length} jogos que você vai criar, do primeiro bloco até a publicação.`,
    notas:
      "Faroeste, arena de laser, ilha de dinossauros, corrida de velocidade e um obby. E claro: com o que você aprender, dá pra criar muitos outros jogos também. Mas esses cinco, que a gente cria no curso, vão te ensinar a base de tudo pra fazer jogos no Roblox com IA. E dá pra começar mesmo que você nunca tenha programado na vida. Nem precisa de um computador da Nasa, relaxa: um computador comum, com internet, já dá conta. Nos próximos minutos, eu vou te mostrar esses jogos, o plano do curso e o método que a gente usa em cada aula, na prática. Beleza?",
  },
  {
    tipo: "frase",
    rotulo: "A ideia do curso",
    linhas: ["Você descreve a ideia.", "A IA ajuda a construir.", "Você entende cada linha."],
    notas:
      "A ideia do curso cabe em três frases. Você descreve o jogo que quer criar. A IA te ajuda a escrever o código. E, o mais importante: você aprende a entender o que ela escreveu. Porque a IA erra, e quem entende o código consegue consertar e mudar o que quiser.",
  },
  {
    tipo: "ia",
    rotulo: "Pedido e código",
    titulo: "Você pede em português. A IA responde em Luau.",
    texto:
      "Luau é a linguagem de programação do Roblox. No curso, você aprende a ler o que a IA escreveu, achar o erro e mudar o que quiser.",
    demo: 1,
    notas:
      "Olha este exemplo. Eu pedi para a IA uma plataforma que some quando alguém pisa nela. Ela respondeu com este código em Luau, a linguagem do Roblox. Parece difícil agora, mas no curso você vai olhar para um código assim e saber o que cada linha faz. Aqui eu não vou explicar linha por linha: isso a gente faz com calma nas aulas.",
  },
  {
    tipo: "aoVivo",
    rotulo: "Do pedido ao jogo",
    titulo: "Do pedido ao jogo",
    texto: "Um pedido bem feito vira um obby que você já pode jogar.",
    demo: 1,
    // Os tempos acompanham a fala do vídeo: "o pedido entra, o mapa vai sendo montado,
    // e o personagem já sai jogando".
    etapas: [
      { titulo: "O pedido entra", imagem: null, aos: 2.4 },
      {
        titulo: "O mapa é montado no Roblox Studio",
        imagem: { src: roblox("studio.jpg"), alt: "Notebook com o Roblox Studio aberto, editando uma ilha" },
        aos: 3.4,
      },
      {
        titulo: "E já dá para jogar",
        imagem: { src: roblox("obby.jpg"), alt: "Fase de obby com plataformas coloridas" },
        aos: 4.8,
      },
    ],
    notas:
      "E o que esse código vira? Olha só: o pedido entra, o mapa vai sendo montado e o personagem já sai jogando. No Roblox Studio de verdade, você monta os blocos, coloca o código e aperta Play para testar. É assim que nasce o primeiro jogo do curso: o obby. (Para quem apresenta: se der, troque este slide por uma demonstração ao vivo no Studio. Mostre o resultado funcionando, sem ensinar o passo a passo.)",
  },
  {
    tipo: "jogos",
    rotulo: `Os ${projetos.length} jogos`,
    titulo: `Neste curso, você cria ${projetos.length} jogos`,
    texto: "Cada jogo ensina algo novo. E cada um fica pronto para você jogar com os amigos.",
    notas:
      "E aqui está a parte mais legal. No curso, a gente não fica só na teoria: você constrói cinco jogos. Começa com um obby, depois vem uma corrida de velocidade, uma cidade de faroeste, uma arena de tiro em primeira pessoa e uma ilha de dinossauros. Vou te mostrar cada um.",
  },
  {
    tipo: "jogo",
    projeto: "corrida",
    rotulo: "Corrida de velocidade",
    notas: `Projeto ${numeroDoProjeto("corrida")}: a corrida de velocidade. Você cria o seu próprio herói veloz com IA, monta pistas com impulsos, rampas e loops e coloca um cronômetro com ranking de recordes para desafiar os amigos. É aqui também que você faz um Game Pass de velocidade, o primeiro passo para monetizar.`,
  },
  {
    tipo: "jogo",
    projeto: "faroeste",
    rotulo: "Faroeste",
    notas: `Projeto ${numeroDoProjeto("faroeste")}: a cidade do Velho Oeste. Saloon, caixa d'água, cavalo e missões de xerife. Você aprende a criar personagens que conversam com o jogador e dão missões, com recompensa no fim. É o tipo de jogo que dá vontade de voltar no dia seguinte.`,
  },
  {
    tipo: "jogo",
    projeto: "arena",
    rotulo: "Arena FPS",
    notas: `Projeto ${numeroDoProjeto("arena")}: a arena FPS. Tiro em primeira pessoa com blasters de laser, no estilo laser tag: time vermelho contra time azul. Você programa o disparo, as rodadas e o placar ao vivo. E sem sangue: é ação e estratégia, sem violência pesada.`,
  },
  {
    tipo: "jogo",
    projeto: "dinossauros",
    rotulo: "Ilha dos dinossauros",
    notas: `Projeto ${numeroDoProjeto("dinossauros")}: a ilha dos dinossauros. Os dinossauros são criados com IA, a partir de um texto ou de um desenho seu, e andam sozinhos pela ilha. O jogador choca ovos, monta uma coleção, e o progresso fica salvo para a próxima vez que ele entrar.`,
  },
  {
    tipo: "personagens",
    rotulo: "Personagens 3D",
    titulo: "Personagens 3D criados com IA",
    texto:
      "O herói da corrida e os dinossauros da ilha não vêm prontos: você cria os seus com IA e leva para dentro do jogo.",
    passos: passos3D,
    imagem: { src: roblox("robos.jpg"), alt: "Três robôs 3D lado a lado, um laranja, um amarelo e um cinza" },
    notas:
      "Sabe esses personagens? No curso, você aprende a criar os seus com IA. Você descreve o personagem ou manda um desenho, a IA gera o modelo 3D, e você prepara e coloca no Roblox Studio. Este robô é um exemplo de personagem 3D.",
  },
  {
    tipo: "metodo",
    rotulo: "O método",
    titulo: "O método: pedir, entender, ajustar",
    passos: [
      { titulo: "Pedir", texto: "Descrever o que o jogo precisa fazer, do jeito que a IA entende." },
      { titulo: "Entender", texto: "Ler o código que a IA escreveu e saber o que cada parte faz." },
      { titulo: "Ajustar", texto: "Achar o erro quando a IA erra e mudar o que você quiser." },
    ],
    destaque: "A IA erra. Quem entende o código percebe e conserta.",
    notas:
      "Em todos os jogos, a gente usa o mesmo método: pedir, entender e ajustar. A IA é rápida, mas erra, e às vezes erra feio. Quem só copia e cola fica travado. Quem entende o código percebe o erro e conserta. É isso que o curso treina, jogo após jogo.",
  },
  {
    tipo: "grade",
    rotulo: "Grade do curso",
    titulo: "O caminho completo",
    notas:
      "Este é o caminho completo. Primeiro a base: o Roblox Studio, a IA como dupla de programação, o Luau e os personagens 3D. Depois os cinco jogos, um por módulo, com interface e progresso salvo no meio do caminho. E no fim: como monetizar e divulgar o seu jogo.",
  },
  {
    tipo: "dinheiro",
    rotulo: "E o dinheiro?",
    titulo: "E dá para ganhar dinheiro?",
    texto: "Dá, pelas formas oficiais do Roblox. Mas leva trabalho e tempo, e ninguém pode garantir resultado.",
    itens: [
      {
        titulo: "Game Passes",
        texto: "Vantagens que o jogador compra uma vez com Robux, como correr mais rápido.",
      },
      {
        titulo: "Developer Products",
        texto: "Compras que podem se repetir, como moedas ou vidas extras.",
      },
      {
        titulo: "DevEx",
        texto: "O programa do Roblox que troca Robux ganhos por dinheiro. Tem idade mínima e outras regras.",
      },
    ],
    aviso: "As regras do DevEx mudam: confira sempre a página oficial do Roblox.",
    notas:
      "Muita gente pergunta: dá para ganhar dinheiro? Dá, pelas formas oficiais do Roblox: Game Passes, Developer Products e o DevEx, que troca Robux por dinheiro. Mas eu vou ser honesto com você: leva trabalho, tempo e um jogo que as pessoas gostem de jogar. O curso ensina o caminho. Ninguém pode garantir quanto você vai ganhar.",
  },
  {
    tipo: "paraQuem",
    rotulo: "Para quem é",
    titulo: "Para quem é este curso",
    notas:
      "Este curso é para quem joga Roblox e quer criar em vez de só jogar, para quem nunca programou e para quem já mexe no Studio e quer ir mais rápido. E não é para quem procura dinheiro rápido ou espera que a IA faça tudo sozinha.",
  },
  {
    tipo: "pais",
    rotulo: "Para os pais",
    titulo: "Para os pais e responsáveis",
    texto: "Se você é menor de idade, mostre este curso para quem cuida de você. A compra é feita por um adulto.",
    notas: `Agora uma palavra para os pais. O curso ensina lógica de programação, design de jogos, modelagem 3D e noções de negócio. As aulas são gravadas, no ritmo do aluno. A compra é feita por um adulto, e tem ${oferta.garantiaDias} dias de garantia. Se você é menor de idade, mostre esta apresentação para o seu responsável. No site tem uma mensagem pronta para mandar para ele.`,
  },
  {
    tipo: "oferta",
    rotulo: "Como entrar",
    titulo: "Como entrar no curso",
    notas: `Para entrar, é assim: você tem acesso a todos os módulos, aos ${projetos.length} jogos, à biblioteca de pedidos para a IA e aos modelos de código. O valor é ${oferta.preco}, ${oferta.parcelamento}, no ${oferta.formasDePagamento}. E você tem ${oferta.garantiaDias} dias de garantia: se não gostar, devolvemos 100% do valor. O link está na tela.`,
  },
  {
    tipo: "final",
    rotulo: "Encerramento",
    titulo: "Qual desses jogos você vai criar primeiro?",
    texto: "Te vejo no curso.",
    notas:
      "E agora eu quero saber: qual desses jogos você vai criar primeiro? O obby, a corrida, o faroeste, a arena ou a ilha dos dinossauros? Conta nos comentários. O link para conhecer o curso está na tela. Te vejo lá!",
  },
];
