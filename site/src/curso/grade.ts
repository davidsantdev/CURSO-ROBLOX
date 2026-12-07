/**
 * A grade PÚBLICA do curso: só os ids e os títulos dos módulos e das aulas.
 *
 * Este é o único pedaço do curso que o site de vendas usa (src/conteudo.ts), e por isso ele
 * pode ir para o navegador. O conteúdo das aulas, os vídeos e as respostas dos quizzes ficam em
 * src/curso/modulos e NUNCA podem ser importados pelo conteudo.ts nem por um Client Component.
 *
 * Para mudar um título, mude aqui E no arquivo do módulo: src/curso/index.ts confere, ao carregar,
 * que os dois batem (ids, títulos e ordem), então um esquecimento aparece na hora como erro.
 * Roda no Next e direto no Node (sem imports).
 */
export type AulaDaGrade = { id: string; titulo: string };
export type ModuloDaGrade = {
  id: string;
  titulo: string;
  projeto?: "obby" | "corrida" | "faroeste" | "arena" | "dinossauros";
  aulas: AulaDaGrade[];
};

export const GRADE: ModuloDaGrade[] = [
  {
    id: "m01",
    titulo: "Primeiros passos no Roblox Studio",
    aulas: [
      { id: "instalar-e-configurar-o-studio", titulo: "Instalar e configurar o Studio" },
      { id: "conhecer-a-tela-explorer-propriedades-e-toolbox", titulo: "Conhecer a tela: Explorer, Propriedades e Toolbox" },
      { id: "pecas-cores-e-materiais", titulo: "Peças, cores e materiais" },
      { id: "seu-primeiro-mapa-publicado", titulo: "Seu primeiro mapa publicado" },
    ],
  },
  {
    id: "m02",
    titulo: "A IA como sua dupla de programação",
    aulas: [
      { id: "como-pedir-codigo-para-a-ia-do-jeito-certo", titulo: "Como pedir código para a IA do jeito certo" },
      { id: "assistente-do-roblox-studio-claude-e-chatgpt", titulo: "Assistente do Roblox Studio, Claude e ChatGPT" },
      { id: "ler-testar-e-corrigir-o-que-a-ia-escreveu", titulo: "Ler, testar e corrigir o que a IA escreveu" },
      { id: "quando-nao-confiar-na-resposta-da-ia", titulo: "Quando não confiar na resposta da IA" },
    ],
  },
  {
    id: "m03",
    titulo: "Luau na prática",
    aulas: [
      { id: "variaveis-funcoes-e-eventos", titulo: "Variáveis, funções e eventos" },
      { id: "placar-moedas-e-checkpoints", titulo: "Placar, moedas e checkpoints" },
      { id: "portas-armadilhas-e-plataformas", titulo: "Portas, armadilhas e plataformas" },
      { id: "scripts-organizados-sem-bagunca", titulo: "Scripts organizados, sem bagunça" },
    ],
  },
  {
    id: "m04",
    titulo: "Personagens e objetos 3D com IA",
    aulas: [
      { id: "gerar-modelos-3d-a-partir-de-texto-ou-imagem", titulo: "Gerar modelos 3D a partir de texto ou imagem" },
      { id: "limpar-e-otimizar-o-modelo", titulo: "Limpar e otimizar o modelo" },
      { id: "rig-e-animacao", titulo: "Rig e animação" },
      { id: "importar-e-usar-no-studio", titulo: "Importar e usar no Studio" },
    ],
  },
  {
    id: "m05",
    titulo: "Projeto 1: Obby de plataformas",
    projeto: "obby",
    aulas: [
      { id: "planejar-as-fases", titulo: "Planejar as fases" },
      { id: "plataformas-que-somem-armadilhas-e-checkpoints", titulo: "Plataformas que somem, armadilhas e checkpoints" },
      { id: "testar-com-amigos", titulo: "Testar com amigos" },
      { id: "publicar-o-primeiro-jogo", titulo: "Publicar o primeiro jogo" },
    ],
  },
  {
    id: "m06",
    titulo: "Interface, celular e progresso salvo",
    aulas: [
      { id: "telas-botoes-e-uma-loja-dentro-do-jogo", titulo: "Telas, botões e uma loja dentro do jogo" },
      { id: "jogo-que-funciona-bem-no-celular", titulo: "Jogo que funciona bem no celular" },
      { id: "datastores-salvar-o-progresso-sem-perder-dados", titulo: "DataStores: salvar o progresso sem perder dados" },
      { id: "recompensas-diarias-e-motivos-para-voltar", titulo: "Recompensas diárias e motivos para voltar" },
    ],
  },
  {
    id: "m07",
    titulo: "Projeto 2: Corrida de velocidade",
    projeto: "corrida",
    aulas: [
      { id: "heroi-veloz-criado-com-ia", titulo: "Herói veloz criado com IA" },
      { id: "pistas-com-impulsos-rampas-e-loops", titulo: "Pistas com impulsos, rampas e loops" },
      { id: "cronometro-e-ranking-de-recordes", titulo: "Cronômetro e ranking de recordes" },
      { id: "game-pass-de-velocidade", titulo: "Game Pass de velocidade" },
    ],
  },
  {
    id: "m08",
    titulo: "Projeto 3: Cidade do Velho Oeste",
    projeto: "faroeste",
    aulas: [
      { id: "montar-a-cidade-no-deserto-com-a-ia", titulo: "Montar a cidade no deserto com a IA" },
      { id: "personagens-que-conversam-e-dao-missoes", titulo: "Personagens que conversam e dão missões" },
      { id: "missoes-de-xerife-e-recompensas", titulo: "Missões de xerife e recompensas" },
      { id: "cavalo-para-explorar-o-mapa", titulo: "Cavalo para explorar o mapa" },
    ],
  },
  {
    id: "m09",
    titulo: "Projeto 4: Arena de blasters",
    projeto: "arena",
    aulas: [
      { id: "blaster-de-laser-em-primeira-pessoa", titulo: "Blaster de laser em primeira pessoa" },
      { id: "times-rodadas-e-renascimento", titulo: "Times, rodadas e renascimento" },
      { id: "placar-ao-vivo", titulo: "Placar ao vivo" },
      { id: "mapas-equilibrados-para-os-dois-times", titulo: "Mapas equilibrados para os dois times" },
    ],
  },
  {
    id: "m10",
    titulo: "Projeto 5: Ilha dos dinossauros",
    projeto: "dinossauros",
    aulas: [
      { id: "dinossauros-3d-gerados-com-ia", titulo: "Dinossauros 3D gerados com IA" },
      { id: "criaturas-que-andam-sozinhas-pela-ilha", titulo: "Criaturas que andam sozinhas pela ilha" },
      { id: "chocar-ovos-e-montar-sua-colecao", titulo: "Chocar ovos e montar sua coleção" },
      { id: "salvar-o-progresso-de-cada-jogador", titulo: "Salvar o progresso de cada jogador" },
    ],
  },
  {
    id: "m11",
    titulo: "Monetização",
    aulas: [
      { id: "game-passes", titulo: "Game Passes" },
      { id: "developer-products", titulo: "Developer Products" },
      { id: "como-o-devex-transforma-robux-em-dinheiro", titulo: "Como o DevEx transforma Robux em dinheiro" },
      { id: "preco-justo-para-um-publico-jovem", titulo: "Preço justo para um público jovem" },
    ],
  },
  {
    id: "m12",
    titulo: "Publicar, divulgar e crescer",
    aulas: [
      { id: "icone-thumbnail-e-descricao", titulo: "Ícone, thumbnail e descrição" },
      { id: "anuncios-dentro-do-roblox", titulo: "Anúncios dentro do Roblox" },
      { id: "ler-as-metricas-do-jogo", titulo: "Ler as métricas do jogo" },
      { id: "plano-de-atualizacoes", titulo: "Plano de atualizações" },
    ],
  },
];
