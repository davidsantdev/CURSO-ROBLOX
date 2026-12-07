// Entrar com senha, trocar a senha e editar o perfil.
import { limparNome, normalizarEmail } from "./acesso.ts";
import { agoraIso, banco } from "./banco.ts";
import { limparFalhas, podeTentar, registrarFalha } from "./limite.ts";
import { conferirSenha, gerarHashSenha, validarSenhaNova } from "./senhas.ts";

export type Cor = "amarelo" | "azul" | "vermelho" | "verde" | "ceu";
export const CORES: readonly Cor[] = ["amarelo", "azul", "vermelho", "verde", "ceu"];
export const META_SEMANAL_MINIMA = 1;
export const META_SEMANAL_MAXIMA = 14;

const ERRO_LOGIN = "E-mail ou senha incorretos.";
const ERRO_REVOGADO =
  "Seu acesso ao curso está pausado. Peça para o adulto responsável falar com a equipe Kriazu.";
const ERRO_MUITAS_TENTATIVAS = "Muitas tentativas seguidas. Espere 15 minutos e tente de novo.";

// Chaves com prefixo próprio: se a tela também limitar tentativas, as contagens não se somam.
const chaveEntrar = (email: string) => `conta.entrar:${email}`;
const chaveTrocarSenha = (alunoId: number) => `conta.trocarSenha:${alunoId}`;

/**
 * Confere e-mail e senha. A mensagem de erro é a mesma para e-mail que não existe,
 * conta sem senha e senha errada. Depois de 5 erros em 15 minutos no mesmo e-mail,
 * recusa sem conferir.
 */
export function entrarComSenha(
  email: string,
  senha: string,
): { alunoId: number } | { erro: string } {
  const emailNormalizado = normalizarEmail(email);
  if (!emailNormalizado || !senha) return { erro: ERRO_LOGIN };
  const chave = chaveEntrar(emailNormalizado);
  if (!podeTentar(chave)) return { erro: ERRO_MUITAS_TENTATIVAS };

  const aluno = banco()
    .prepare("SELECT id, senha_hash, acesso_revogado_em FROM alunos WHERE email = ?")
    .get(emailNormalizado) as
    | { id: number; senha_hash: string | null; acesso_revogado_em: string | null }
    | undefined;
  // Roda o scrypt mesmo sem conta, para o tempo de resposta não contar se o e-mail existe.
  const senhaConfere = conferirSenha(senha, aluno?.senha_hash ?? null);
  if (!aluno || !senhaConfere) {
    registrarFalha(chave);
    return { erro: ERRO_LOGIN };
  }

  limparFalhas(chave);
  // Só depois da senha certa: quem não sabe a senha não descobre nada sobre a conta.
  if (aluno.acesso_revogado_em) return { erro: ERRO_REVOGADO };

  banco().prepare("UPDATE alunos SET ultimo_acesso_em = ? WHERE id = ?").run(agoraIso(), aluno.id);
  return { alunoId: aluno.id };
}

/** Id do aluno com esse e-mail e acesso ativo (com ou sem senha), ou null. */
export function alunoComAcessoPorEmail(email: string): number | null {
  const aluno = banco()
    .prepare("SELECT id FROM alunos WHERE email = ? AND acesso_revogado_em IS NULL")
    .get(normalizarEmail(email)) as { id: number } | undefined;
  return aluno?.id ?? null;
}

/** Troca a senha de quem já está logado. Lança Error com mensagem amigável se não der. */
export function trocarSenha(alunoId: number, atual: string, nova: string): void {
  const chave = chaveTrocarSenha(alunoId);
  if (!podeTentar(chave)) throw new Error(ERRO_MUITAS_TENTATIVAS);
  validarSenhaNova(nova);

  const aluno = banco().prepare("SELECT senha_hash FROM alunos WHERE id = ?").get(alunoId) as
    | { senha_hash: string | null }
    | undefined;
  if (!aluno) throw new Error("Não encontramos a sua conta.");
  if (!conferirSenha(atual, aluno.senha_hash)) {
    registrarFalha(chave);
    throw new Error("A senha atual não está certa.");
  }
  limparFalhas(chave);
  if (atual === nova) throw new Error("A senha nova precisa ser diferente da atual.");

  banco()
    .prepare("UPDATE alunos SET senha_hash = ? WHERE id = ?")
    .run(gerarHashSenha(nova), alunoId);
}

/** Muda só os campos enviados. Lança Error com mensagem amigável se algum não servir. */
export function atualizarPerfil(
  alunoId: number,
  dados: { nome?: string; cor?: Cor; metaSemanal?: number },
): void {
  const campos: string[] = [];
  const valores: (string | number)[] = [];

  if (dados.nome !== undefined) {
    campos.push("nome = ?");
    valores.push(limparNome(dados.nome));
  }
  if (dados.cor !== undefined) {
    if (!CORES.includes(dados.cor)) throw new Error("Escolha uma das cores da lista.");
    campos.push("cor = ?");
    valores.push(dados.cor);
  }
  if (dados.metaSemanal !== undefined) {
    const meta = dados.metaSemanal;
    if (!Number.isInteger(meta) || meta < META_SEMANAL_MINIMA || meta > META_SEMANAL_MAXIMA) {
      throw new Error(
        `A meta da semana precisa ser de ${META_SEMANAL_MINIMA} a ${META_SEMANAL_MAXIMA} aulas.`,
      );
    }
    campos.push("meta_semanal = ?");
    valores.push(meta);
  }
  if (campos.length === 0) return;

  // Os nomes das colunas vêm da lista fixa acima, nunca de quem chamou.
  const { changes } = banco()
    .prepare(`UPDATE alunos SET ${campos.join(", ")} WHERE id = ?`)
    .run(...valores, alunoId);
  if (Number(changes) === 0) throw new Error("Não encontramos a sua conta.");
}
