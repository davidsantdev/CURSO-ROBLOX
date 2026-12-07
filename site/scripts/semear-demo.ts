/**
 * Dados de DEMONSTRAÇÃO, para ver a plataforma funcionando com alunos de mentira.
 * Só para teste local: recusa rodar em produção.
 *
 * Rode dentro de site/:  npm run semear-demo
 *
 * Pode rodar quantas vezes quiser: apaga e recria os alunos de demonstração (@kriazu.local).
 * Usa as mesmas funções da plataforma (convite, registros, quizzes, ajuda), com datas no passado
 * para montar um histórico de estudo de verdade.
 */
import { aceitarConvite, liberarAcesso } from "../src/plataforma/acesso.ts";
import { criarPedidoAjuda, responderPedido } from "../src/plataforma/ajuda.ts";
import { banco } from "../src/plataforma/banco.ts";
import {
  definirConclusao,
  definirTarefa,
  registrarAtividade,
  registrarVisita,
  salvarTentativaQuiz,
} from "../src/plataforma/registros.ts";
import { diaLocal, somarDias } from "../src/plataforma/tempo.ts";
import { curso, trilha } from "../src/curso/index.ts";

if (process.env.NODE_ENV === "production") {
  console.error("O semear-demo cria alunos de mentira e não roda em produção.");
  process.exit(1);
}

const SENHA_ADMIN = "kriazu-admin-123";
const SENHA_ALUNO = "kriazu-aluno-123";
const hoje = diaLocal(new Date());

/** Um momento N dias atrás, no meio da tarde de São Paulo (18h UTC). Hoje = agora. */
function diasAtras(n: number, hora = 18): Date {
  if (n <= 0) return new Date();
  return new Date(`${somarDias(hoje, -n)}T${String(hora).padStart(2, "0")}:00:00.000Z`);
}

/** Cria a conta pelo caminho de verdade (convite + senha) e devolve o id. */
function criarConta(email: string, nome: string, senha: string | null, papel: "aluno" | "admin" = "aluno") {
  const { alunoId, link } = liberarAcesso({ email, nome, papel });
  if (senha) aceitarConvite(link.split("/convite/")[1], { nome, senha });
  return { alunoId, link };
}

/** Respostas do quiz com alguns erros de propósito. */
function respostasDoQuiz(moduloIndice: number, erros: number): number[] {
  return curso[moduloIndice].quiz.map((p, i) => (i < erros ? (p.correta + 1) % p.opcoes.length : p.correta));
}

type Plano = {
  alunoId: number;
  /** Dias atrás em que houve estudo, do mais antigo para o mais novo. */
  diasDeEstudo: number[];
  aulasConcluidas: number;
  /** Aula visitada e não concluída (o "continuar"). */
  emAndamento?: number;
  tarefasFeitas: number[];
  quizzes: { modulo: number; erros: number }[];
};

/** Distribui as aulas pelos dias de estudo e grava tudo com as datas certas. */
function estudar({ alunoId, diasDeEstudo, aulasConcluidas, emAndamento, tarefasFeitas, quizzes }: Plano) {
  const minutosDoDia = [22, 35, 41, 18, 30, 48, 26, 33, 15, 39, 44, 27];
  diasDeEstudo.forEach((n, i) => registrarAtividade(alunoId, minutosDoDia[i % minutosDoDia.length] * 60, diasAtras(n, 17)));

  for (let i = 0; i < aulasConcluidas; i++) {
    const n = diasDeEstudo[Math.min(diasDeEstudo.length - 1, Math.floor((i * diasDeEstudo.length) / aulasConcluidas))];
    registrarVisita(alunoId, trilha[i].id, diasAtras(n, 18));
    definirConclusao(alunoId, trilha[i].id, true, diasAtras(n, 19));
    if (tarefasFeitas.includes(i)) {
      const link = i === 3 ? { link: "https://www.roblox.com/games/0/meu-primeiro-mapa" } : {};
      definirTarefa(alunoId, trilha[i].id, true, link, diasAtras(n, 20));
    }
  }
  if (emAndamento !== undefined) registrarVisita(alunoId, trilha[emAndamento].id, diasAtras(diasDeEstudo.at(-1) ?? 0, 21));

  for (const { modulo, erros } of quizzes) {
    const ultimaAula = (modulo + 1) * 4 - 1;
    const n = diasDeEstudo[Math.min(diasDeEstudo.length - 1, Math.floor((ultimaAula * diasDeEstudo.length) / aulasConcluidas))];
    salvarTentativaQuiz(alunoId, curso[modulo].id, respostasDoQuiz(modulo, erros), diasAtras(n, 21));
  }
}

// 1. Apaga a demonstração anterior (as tabelas filhas vão junto, em cascata).
banco().prepare("DELETE FROM alunos WHERE email LIKE '%@kriazu.local'").run();

// 2. Admin.
criarConta("admin@kriazu.local", "Professor Kriazu", SENHA_ADMIN, "admin");

// 3. Lucas: 3 semanas de estudo, módulos 1 e 2 completos, sequência atual de 5 dias.
const lucas = criarConta("lucas@kriazu.local", "Lucas Andrade", SENHA_ALUNO).alunoId;
estudar({
  alunoId: lucas,
  diasDeEstudo: [20, 18, 17, 15, 13, 12, 11, 10, 9, 7, 4, 3, 2, 1, 0],
  aulasConcluidas: 10,
  emAndamento: 10,
  tarefasFeitas: [0, 1, 2, 3, 5, 6],
  quizzes: [
    { modulo: 0, erros: 1 },
    { modulo: 1, erros: 2 },
    { modulo: 1, erros: 0 },
  ],
});
const pedidoRespondido = criarPedidoAjuda(
  lucas,
  {
    assunto: "O script da plataforma não funciona",
    mensagem: "Colei o código que a IA deu, mas a plataforma não some quando eu piso nela. O que pode ser?",
    aulaId: trilha[10].id,
  },
  diasAtras(6),
);
responderPedido(
  pedidoRespondido,
  "Confere se o script está DENTRO da peça (no Explorer ele fica embaixo dela) e se a peça está com Anchored marcado. Se ainda não der, me manda um print do Explorer!",
  diasAtras(5),
);
criarPedidoAjuda(
  lucas,
  {
    assunto: "Dúvida sobre checkpoints",
    mensagem: "Quando eu caio, volto para o começo e não para o último checkpoint. Fiz alguma coisa errada?",
    aulaId: trilha[9].id,
  },
  diasAtras(1),
);

// 4. Rafa: três quartos da trilha, estudando há 6 semanas sem parar há 12 dias.
const rafa = criarConta("rafa@kriazu.local", "Rafa Lima", SENHA_ALUNO).alunoId;
const diasDaRafa = [41, 39, 38, 36, 35, 33, 31, 30, 28, 27, 25, 24, 22, 21, 19, 18, 16, 14, 13];
for (let n = 11; n >= 0; n--) diasDaRafa.push(n);
estudar({
  alunoId: rafa,
  diasDeEstudo: diasDaRafa,
  aulasConcluidas: 36,
  emAndamento: 36,
  tarefasFeitas: Array.from({ length: 36 }, (_, i) => i).filter((i) => i % 5 !== 4),
  quizzes: Array.from({ length: 9 }, (_, modulo) => ({ modulo, erros: modulo % 3 === 1 ? 1 : 0 })),
});

// 5. Bia: acabou de comprar, ainda não criou a senha (convite pendente).
const bia = criarConta("bia@kriazu.local", "Bia Souza", null);

console.log(`
Dados de demonstração prontos (SÓ PARA TESTE LOCAL)

  Quem              E-mail               Senha
  Professor (admin) admin@kriazu.local   ${SENHA_ADMIN}
  Lucas (20%)       lucas@kriazu.local   ${SENHA_ALUNO}
  Rafa (75%)        rafa@kriazu.local    ${SENHA_ALUNO}
  Bia (convite)     bia@kriazu.local     (ainda sem senha)

  Link de convite da Bia: ${bia.link}

Entre em http://localhost:3000/entrar
`);
