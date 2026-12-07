// Fila e envio dos e-mails da plataforma (acesso liberado e link para criar senha).
// Roda no Next e direto no Node (testes): só imports relativos com .ts e nativos do Node.
//
// Provedor: Resend (https://resend.com/docs/api-reference/emails/send-email), pela API HTTP,
// sem biblioteca. Sem RESEND_API_KEY e EMAIL_REMETENTE nada sai: o e-mail fica como
// "sem provedor" e o admin manda o link à mão.
//
// O link de acesso NÃO fica guardado no banco (ele abre a conta): cada envio gera o seu.
import { gerarLinkAdicional, urlDoSite } from "./acesso.ts";
import { agoraIso, banco } from "./banco.ts";

export type TipoEmail = "acesso" | "novo-link";
export type StatusEmail = "pendente" | "enviando" | "enviado" | "falhou" | "sem-provedor" | "cancelado";

/** Textos do site que o e-mail usa (vêm de src/conteudo.ts, por quem chama). */
export type ConfigEnvio = { marca: string; emailContato: string };

export const MAX_TENTATIVAS = 5;
// Espera antes da próxima tentativa, depois de n tentativas que falharam.
const ESPERA_MS = [0, 60_000, 5 * 60_000, 30 * 60_000, 2 * 60 * 60_000];
// Um envio "enviando" há mais tempo que isso morreu no meio (servidor reiniciou): tenta de novo.
const TRAVADO_MS = 10 * 60_000;
const TEMPO_LIMITE_MS = 15_000;

/** Dados do provedor, ou null se o envio de e-mail não estiver configurado. */
export function provedorDeEmail(): { chave: string; remetente: string; url: string } | null {
  const chave = process.env.RESEND_API_KEY?.trim();
  const remetente = process.env.EMAIL_REMETENTE?.trim();
  if (!chave || !remetente) return null;
  // RESEND_API_URL só existe para os testes apontarem para um servidor falso.
  return { chave, remetente, url: process.env.RESEND_API_URL?.trim() || "https://api.resend.com/emails" };
}

/**
 * Põe um e-mail na fila e devolve o id. Se já houver um igual esperando envio, devolve o
 * dele (avisos repetidos não viram e-mails repetidos). Sem provedor, a linha nasce como
 * "sem-provedor", para o admin ver que precisa mandar o link à mão.
 */
export function enfileirarEmail(alunoId: number, tipo: TipoEmail, agora = new Date()): number {
  const db = banco();
  const aluno = db.prepare("SELECT email FROM alunos WHERE id = ?").get(alunoId) as { email: string } | undefined;
  if (!aluno) throw new Error("Aluno não encontrado.");

  const esperando = db
    .prepare(
      `SELECT id FROM emails
       WHERE aluno_id = ? AND tipo = ? AND status IN ('pendente', 'enviando')
       ORDER BY id DESC LIMIT 1`,
    )
    .get(alunoId, tipo) as { id: number } | undefined;
  if (esperando) return esperando.id;

  const status: StatusEmail = provedorDeEmail() ? "pendente" : "sem-provedor";
  const { lastInsertRowid } = db
    .prepare(
      `INSERT INTO emails (aluno_id, tipo, para, status, criado_em, atualizado_em)
       VALUES (?, ?, ?, ?, ?, ?)`,
    )
    .run(alunoId, tipo, aluno.email, status, agoraIso(agora), agoraIso(agora));
  return Number(lastInsertRowid);
}

/** Cancela o que ainda não saiu (compra reembolsada: não faz sentido mandar o acesso). */
export function cancelarEmailsPendentes(alunoId: number, agora = new Date()): void {
  banco()
    .prepare(
      `UPDATE emails SET status = 'cancelado', atualizado_em = ?
       WHERE aluno_id = ? AND status IN ('pendente', 'falhou', 'sem-provedor')`,
    )
    .run(agoraIso(agora), alunoId);
}

/** Volta um e-mail para a fila do zero (botão "Tentar de novo" do admin). */
export function reabrirEmail(id: number, agora = new Date()): void {
  const status: StatusEmail = provedorDeEmail() ? "pendente" : "sem-provedor";
  const { changes } = banco()
    .prepare(
      `UPDATE emails SET status = ?, tentativas = 0, erro = NULL, atualizado_em = ?
       WHERE id = ? AND status <> 'enviando'`,
    )
    .run(status, agoraIso(agora), id);
  if (Number(changes) === 0) throw new Error("E-mail não encontrado ou sendo enviado agora.");
}

type LinhaFila = { id: number; status: StatusEmail; tentativas: number; atualizado_em: string };

/** Ids prontos para (re)tentar agora, dos mais antigos para os mais novos. */
function prontosParaEnviar(agora: Date, limite: number): number[] {
  const linhas = banco()
    .prepare(
      `SELECT id, status, tentativas, atualizado_em FROM emails
       WHERE status = 'pendente'
          OR (status = 'falhou' AND tentativas < ?)
          OR (status = 'enviando' AND atualizado_em <= ?)
       ORDER BY id LIMIT ?`,
    )
    .all(MAX_TENTATIVAS, agoraIso(new Date(agora.getTime() - TRAVADO_MS)), limite * 3) as LinhaFila[];
  return linhas
    .filter((linha) => {
      if (linha.status !== "falhou") return true;
      const espera = ESPERA_MS[Math.min(linha.tentativas, ESPERA_MS.length - 1)];
      return Date.parse(linha.atualizado_em) + espera <= agora.getTime();
    })
    .slice(0, limite)
    .map((linha) => linha.id);
}

/**
 * Envia o que estiver na fila e pronto para sair. Seguro de chamar de vários lugares ao
 * mesmo tempo: cada e-mail é "reservado" no banco antes do envio, e só um envio o pega.
 */
export async function enviarPendentes(
  config: ConfigEnvio,
  agora = new Date(),
  limite = 10,
): Promise<{ enviados: number; falhas: number }> {
  if (!provedorDeEmail()) return { enviados: 0, falhas: 0 };
  let enviados = 0;
  let falhas = 0;
  for (const id of prontosParaEnviar(agora, limite)) {
    const resultado = await enviarUm(id, config);
    if (resultado === "enviado") enviados++;
    else if (resultado === "falhou") falhas++;
  }
  return { enviados, falhas };
}

type AlunoDoEnvio = {
  aluno_id: number;
  tipo: TipoEmail;
  nome: string;
  email: string;
  tem_senha: number;
  acesso_revogado_em: string | null;
};

function marcar(id: number, status: StatusEmail, erro: string | null, extra: { tentativas?: number } = {}): void {
  const agora = agoraIso();
  banco()
    .prepare(
      `UPDATE emails
       SET status = ?, erro = ?, atualizado_em = ?,
           enviado_em = CASE WHEN ? = 'enviado' THEN ? ELSE enviado_em END,
           tentativas = COALESCE(?, tentativas)
       WHERE id = ?`,
    )
    .run(status, erro, agora, status, agora, extra.tentativas ?? null, id);
}

async function enviarUm(id: number, config: ConfigEnvio): Promise<StatusEmail | "pulado"> {
  const agora = new Date();
  const db = banco();
  // Reserva: só um envio passa daqui com este e-mail.
  const { changes } = db
    .prepare(
      `UPDATE emails SET status = 'enviando', tentativas = tentativas + 1, atualizado_em = ?
       WHERE id = ? AND (status IN ('pendente', 'falhou') OR (status = 'enviando' AND atualizado_em <= ?))`,
    )
    .run(agoraIso(agora), id, agoraIso(new Date(agora.getTime() - TRAVADO_MS)));
  if (Number(changes) === 0) return "pulado";

  const dados = db
    .prepare(
      `SELECT e.aluno_id, e.tipo, a.nome, a.email, a.senha_hash IS NOT NULL AS tem_senha, a.acesso_revogado_em
       FROM emails e JOIN alunos a ON a.id = e.aluno_id
       WHERE e.id = ?`,
    )
    .get(id) as AlunoDoEnvio | undefined;
  if (!dados || dados.acesso_revogado_em) {
    marcar(id, "cancelado", "O acesso do aluno está revogado.");
    return "cancelado";
  }

  const provedor = provedorDeEmail();
  if (!provedor) {
    marcar(id, "sem-provedor", null);
    return "sem-provedor";
  }

  let mensagem: MensagemEmail;
  try {
    const { link } = gerarLinkAdicional(dados.aluno_id);
    mensagem = montarEmail({
      tipo: dados.tipo,
      nome: dados.nome,
      email: dados.email,
      temSenha: dados.tem_senha === 1,
      link,
      config,
    });
  } catch (erro) {
    marcar(id, "falhou", erro instanceof Error ? erro.message : "Não deu para montar o e-mail.");
    return "falhou";
  }

  try {
    const resposta = await fetch(provedor.url, {
      method: "POST",
      headers: { Authorization: `Bearer ${provedor.chave}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: provedor.remetente,
        to: [dados.email],
        reply_to: config.emailContato,
        subject: mensagem.assunto,
        html: mensagem.html,
        text: mensagem.texto,
      }),
      signal: AbortSignal.timeout(TEMPO_LIMITE_MS),
    });
    if (resposta.ok) {
      marcar(id, "enviado", null);
      return "enviado";
    }
    const corpo = (await resposta.text().catch(() => "")).slice(0, 300);
    // 4xx (fora 429) não melhora tentando de novo: endereço inválido, remetente não verificado...
    const definitivo = resposta.status >= 400 && resposta.status < 500 && resposta.status !== 429;
    marcar(id, "falhou", `O provedor respondeu ${resposta.status}. ${corpo}`.trim(), definitivo ? { tentativas: MAX_TENTATIVAS } : {});
    return "falhou";
  } catch (erro) {
    marcar(id, "falhou", erro instanceof Error ? `Sem resposta do provedor: ${erro.message}` : "Sem resposta do provedor.");
    return "falhou";
  }
}

// ---------------------------------------------------------------------------
// Conteúdo dos e-mails
// ---------------------------------------------------------------------------

export type MensagemEmail = { assunto: string; html: string; texto: string };

const ESCAPES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
function escapar(valor: string): string {
  return valor.replace(/[&<>"']/g, (c) => ESCAPES[c]);
}

/** Monta o e-mail (assunto, HTML e texto puro). Exportado para os testes. */
export function montarEmail(dados: {
  tipo: TipoEmail;
  nome: string;
  email: string;
  temSenha: boolean;
  link: string;
  config: ConfigEnvio;
}): MensagemEmail {
  const { marca, emailContato } = dados.config;
  const primeiroNome = dados.nome.split(" ")[0] || dados.nome;
  const entrar = `${urlDoSite()}/entrar`;

  type Bloco = { assunto: string; titulo: string; paragrafos: string[]; botao: { rotulo: string; link: string }; depois: string[] };
  let bloco: Bloco;
  if (dados.tipo === "acesso" && !dados.temSenha) {
    bloco = {
      assunto: `Seu acesso ao ${marca} está liberado!`,
      titulo: "Pagamento confirmado! 🎮",
      paragrafos: [
        `Oi, ${primeiroNome}! O curso já está te esperando. Falta só um passo: criar a sua senha.`,
      ],
      botao: { rotulo: "Criar minha senha", link: dados.link },
      depois: [
        `O link vale por 7 dias e funciona uma vez. Depois, é só entrar em ${entrar} com este e-mail (${dados.email}) e a senha que você criou.`,
        "Quem vai fazer o curso é outra pessoa, como o seu filho? Abra o link junto com ela: na tela da senha dá para colocar o nome dela.",
      ],
    };
  } else if (dados.tipo === "acesso") {
    bloco = {
      assunto: `Seu acesso ao ${marca} está liberado!`,
      titulo: "Pagamento confirmado! 🎮",
      paragrafos: [`Oi, ${primeiroNome}! Seu acesso está ativo. Entre com o seu e-mail e a sua senha de sempre.`],
      botao: { rotulo: `Entrar no ${marca}`, link: entrar },
      depois: [`Esqueceu a senha? Crie outra por este link (vale por 7 dias): ${dados.link}`],
    };
  } else {
    bloco = {
      assunto: `Seu link para entrar no ${marca}`,
      titulo: dados.temSenha ? "Vamos criar uma senha nova" : "Seu link de acesso",
      paragrafos: [
        dados.temSenha
          ? `Oi, ${primeiroNome}! Recebemos um pedido para criar uma senha nova para ${dados.email}.`
          : `Oi, ${primeiroNome}! Aqui está o seu link para criar a senha e entrar no curso.`,
      ],
      botao: { rotulo: dados.temSenha ? "Criar senha nova" : "Criar minha senha", link: dados.link },
      depois: [
        "O link vale por 7 dias e funciona uma vez.",
        ...(dados.temSenha ? ["Se não foi você que pediu, pode ignorar este e-mail: a sua senha atual continua valendo."] : []),
      ],
    };
  }

  const rodape = `Dúvidas? É só responder este e-mail ou escrever para ${emailContato}.`;
  const texto = [
    bloco.titulo,
    "",
    ...bloco.paragrafos,
    "",
    `${bloco.botao.rotulo}: ${bloco.botao.link}`,
    "",
    ...bloco.depois,
    "",
    rodape,
    `Equipe ${marca}`,
  ].join("\n");

  const p = (conteudo: string) =>
    `<p style="margin:0 0 16px;font-size:16px;line-height:1.55;color:#151936;">${escapar(conteudo)}</p>`;
  const html = `<!doctype html>
<html lang="pt-BR">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapar(bloco.assunto)}</title></head>
<body style="margin:0;padding:0;background:#e6e9ef;font-family:Arial,Helvetica,sans-serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#e6e9ef;padding:24px 12px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:3px solid #151936;border-radius:14px;">
<tr><td style="padding:22px 28px;border-bottom:3px solid #151936;background:#ffc93c;border-radius:11px 11px 0 0;">
<span style="font-size:22px;font-weight:800;color:#151936;letter-spacing:0.5px;">${escapar(marca)}</span>
</td></tr>
<tr><td style="padding:28px;">
<h1 style="margin:0 0 16px;font-size:24px;line-height:1.25;color:#151936;">${escapar(bloco.titulo)}</h1>
${bloco.paragrafos.map(p).join("\n")}
<table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 24px;"><tr><td style="background:#ffc93c;border:3px solid #151936;border-radius:10px;">
<a href="${escapar(bloco.botao.link)}" style="display:inline-block;padding:14px 26px;font-size:17px;font-weight:800;color:#151936;text-decoration:none;">${escapar(bloco.botao.rotulo)}</a>
</td></tr></table>
${bloco.depois.map(p).join("\n")}
<p style="margin:24px 0 0;font-size:14px;line-height:1.5;color:#474e6e;">${escapar(rodape)}<br>Equipe ${escapar(marca)}</p>
</td></tr>
</table>
<p style="margin:16px 0 0;font-size:12px;color:#474e6e;">Se o botão não abrir, copie este endereço no navegador:<br><span style="word-break:break-all;">${escapar(bloco.botao.link)}</span></p>
</td></tr>
</table>
</body>
</html>`;

  return { assunto: bloco.assunto, html, texto };
}
