// Pedidos da Cakto: guarda cada pedido e aplica no acesso o que o aviso de pagamento pede.
// Roda no Next e direto no Node (testes): só imports relativos com .ts e nativos do Node.
//
// Regras (a Cakto pode mandar o mesmo aviso mais de uma vez e fora de ordem):
// - liberar é idempotente: o pedido guarda quando liberou, e um aviso repetido não faz nada;
// - um pedido reembolsado nunca volta a liberar, mesmo que um "aprovado" atrasado chegue depois;
// - retirar o acesso só acontece se o aluno não tiver outra compra ativa, e nunca com um admin.
import { liberarAcessoSemLink, reativarAcesso, revogarAcesso } from "./acesso.ts";
import { agoraIso, banco, transacao } from "./banco.ts";
import { acaoDoEvento, pedidoDoCurso, type Entrega, type PedidoCakto } from "./cakto.ts";
import { cancelarEmailsPendentes, enfileirarEmail } from "./emails.ts";

export type ResultadoEvento = "processado" | "ignorado" | "recusado" | "erro";

/** Ofertas e produtos que contam como compra do curso. */
export type Aceitos = { ofertas: string[]; produtos: string[] };

// Avisos guardados por este tempo (para conferir no admin); os mais velhos são apagados.
const RETENCAO_EVENTOS_DIAS = 180;
const DIA_MS = 24 * 60 * 60 * 1000;

/** Grava um aviso recebido e o que foi feito com ele. */
export function registrarEvento(
  dados: { evento: string | null; pedidoId?: string | null; resultado: ResultadoEvento; detalhe: string },
  agora = new Date(),
): void {
  const db = banco();
  db.prepare(
    "INSERT INTO eventos_cakto (recebido_em, evento, pedido_id, resultado, detalhe) VALUES (?, ?, ?, ?, ?)",
  ).run(agoraIso(agora), dados.evento?.slice(0, 80) ?? null, dados.pedidoId ?? null, dados.resultado, dados.detalhe.slice(0, 500));
  db.prepare("DELETE FROM eventos_cakto WHERE recebido_em < ?").run(
    agoraIso(new Date(agora.getTime() - RETENCAO_EVENTOS_DIAS * DIA_MS)),
  );
}

type LinhaPedido = {
  id: string;
  status: string;
  aluno_id: number | null;
  acesso_liberado_em: string | null;
  acesso_suspenso_em: string | null;
  acesso_retirado_em: string | null;
};

// Status que só valem antes do pagamento: um aviso atrasado com eles não apaga um status mais novo.
const STATUS_ANTES_DO_PAGAMENTO = new Set(["waiting_payment"]);

function salvarPedido(evento: string, pedido: PedidoCakto, atual: LinhaPedido | undefined, agora: Date): void {
  let status = pedido.status;
  if (atual) {
    const atrasado = STATUS_ANTES_DO_PAGAMENTO.has(status) && !STATUS_ANTES_DO_PAGAMENTO.has(atual.status);
    const voltaDepoisDoReembolso = atual.acesso_retirado_em !== null && (status === "paid" || STATUS_ANTES_DO_PAGAMENTO.has(status));
    if (atrasado || voltaDepoisDoReembolso) status = atual.status;
  }
  banco()
    .prepare(
      `INSERT INTO pedidos (id, ref_id, status, ultimo_evento, email, nome, telefone, produto, oferta_id,
                            valor_centavos, metodo, callback, criado_em, pago_em, atualizado_em, email_cakto_falhou_em)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT (id) DO UPDATE SET
         ref_id = COALESCE(excluded.ref_id, ref_id),
         status = excluded.status,
         ultimo_evento = excluded.ultimo_evento,
         email = excluded.email,
         nome = COALESCE(excluded.nome, nome),
         telefone = COALESCE(excluded.telefone, telefone),
         produto = COALESCE(excluded.produto, produto),
         oferta_id = COALESCE(excluded.oferta_id, oferta_id),
         valor_centavos = COALESCE(excluded.valor_centavos, valor_centavos),
         metodo = COALESCE(excluded.metodo, metodo),
         callback = COALESCE(excluded.callback, callback),
         pago_em = COALESCE(excluded.pago_em, pago_em),
         atualizado_em = excluded.atualizado_em,
         email_cakto_falhou_em = COALESCE(excluded.email_cakto_falhou_em, email_cakto_falhou_em)`,
    )
    .run(
      pedido.id,
      pedido.refId,
      status,
      evento,
      pedido.email.trim().toLowerCase(),
      pedido.nome,
      pedido.telefone,
      pedido.produtoNome,
      pedido.ofertaId,
      pedido.valorCentavos,
      pedido.metodo,
      pedido.callback,
      pedido.criadoEm ?? agoraIso(agora),
      pedido.pagoEm,
      agoraIso(agora),
      evento === "purchase_email_failed" ? agoraIso(agora) : null,
    );
}

/** Nome para a conta nova: o do comprador, ou o começo do e-mail se a Cakto não mandar nome. */
function nomeDoComprador(pedido: PedidoCakto): string {
  const nome = pedido.nome?.trim();
  if (nome) return nome.slice(0, 80);
  return pedido.email.split("@")[0].slice(0, 80) || "Aluno";
}

// O aluno ainda tem outra compra que dá acesso (liberada e não retirada)?
function temOutraCompraAtiva(alunoId: number, pedidoId: string): boolean {
  return Boolean(
    banco()
      .prepare(
        `SELECT 1 FROM pedidos
         WHERE aluno_id = ? AND id <> ? AND acesso_liberado_em IS NOT NULL
           AND acesso_retirado_em IS NULL AND acesso_suspenso_em IS NULL
         LIMIT 1`,
      )
      .get(alunoId, pedidoId),
  );
}

function ehAdmin(alunoId: number): boolean {
  const linha = banco().prepare("SELECT papel FROM alunos WHERE id = ?").get(alunoId) as { papel: string } | undefined;
  return linha?.papel === "admin";
}

function temSenha(alunoId: number): boolean {
  const linha = banco().prepare("SELECT senha_hash IS NOT NULL AS tem FROM alunos WHERE id = ?").get(alunoId) as
    | { tem: number }
    | undefined;
  return linha?.tem === 1;
}

/** Aplica um pedido. Devolve o que aconteceu, em português, para o registro do admin. */
function aplicarPedido(evento: string, pedido: PedidoCakto, agora: Date): { detalhe: string; emails: number } {
  return transacao(() => {
    const db = banco();
    const atual = db
      .prepare(
        "SELECT id, status, aluno_id, acesso_liberado_em, acesso_suspenso_em, acesso_retirado_em FROM pedidos WHERE id = ?",
      )
      .get(pedido.id) as LinhaPedido | undefined;
    salvarPedido(evento, pedido, atual, agora);

    const acao = acaoDoEvento(evento, pedido);
    const marcar = (coluna: string, valor: string | null) =>
      db.prepare(`UPDATE pedidos SET ${coluna} = ? WHERE id = ?`).run(valor, pedido.id);

    if (acao === "liberar") {
      if (atual?.acesso_retirado_em) return { detalhe: "Ignorado: este pedido já foi reembolsado ou contestado.", emails: 0 };
      if (atual?.acesso_liberado_em && !atual.acesso_suspenso_em) {
        return { detalhe: "Acesso já estava liberado (aviso repetido).", emails: 0 };
      }
      const { alunoId, novo } = liberarAcessoSemLink({ email: pedido.email, nome: nomeDoComprador(pedido) });
      db.prepare("UPDATE pedidos SET aluno_id = ?, acesso_liberado_em = COALESCE(acesso_liberado_em, ?), acesso_suspenso_em = NULL WHERE id = ?").run(
        alunoId,
        agoraIso(agora),
        pedido.id,
      );
      enfileirarEmail(alunoId, "acesso", agora);
      return { detalhe: novo ? "Acesso liberado para um aluno novo." : "Acesso liberado (o aluno já tinha conta).", emails: 1 };
    }

    if (acao === "retirar" || acao === "suspender") {
      const alunoId = atual?.aluno_id ?? null;
      if (acao === "retirar") marcar("acesso_retirado_em", atual?.acesso_retirado_em ?? agoraIso(agora));
      if (!alunoId || !atual?.acesso_liberado_em) {
        // Compra que não passou pela integração (feita antes dela, por exemplo): não mexe em
        // conta nenhuma sozinho, mas avisa se existe um aluno com esse e-mail.
        const conta = db.prepare("SELECT 1 FROM alunos WHERE email = ?").get(pedido.email.trim().toLowerCase());
        return {
          detalhe: conta
            ? `Pedido marcado. Ele não liberou acesso por aqui, mas existe um aluno com ${pedido.email}: confira no admin se o acesso deve ser revogado.`
            : "Pedido atualizado (ele não tinha liberado acesso).",
          emails: 0,
        };
      }
      if (acao === "suspender") {
        if (atual.acesso_retirado_em || atual.acesso_suspenso_em) return { detalhe: "Acesso já estava suspenso ou retirado.", emails: 0 };
        marcar("acesso_suspenso_em", agoraIso(agora));
      }
      if (atual.acesso_retirado_em && acao === "retirar") return { detalhe: "Acesso já tinha sido retirado (aviso repetido).", emails: 0 };
      if (temOutraCompraAtiva(alunoId, pedido.id)) return { detalhe: "Pedido marcado; o acesso continua por outra compra ativa.", emails: 0 };
      if (ehAdmin(alunoId)) return { detalhe: "Pedido marcado; o acesso de um admin não é retirado.", emails: 0 };
      revogarAcesso(alunoId);
      cancelarEmailsPendentes(alunoId, agora);
      return {
        detalhe: acao === "retirar" ? "Acesso retirado (reembolso ou contestação)." : "Acesso suspenso (parcela em atraso).",
        emails: 0,
      };
    }

    if (acao === "retomar") {
      if (!atual?.aluno_id || !atual.acesso_suspenso_em || atual.acesso_retirado_em) {
        return { detalhe: "Pedido atualizado (não havia suspensão para desfazer).", emails: 0 };
      }
      marcar("acesso_suspenso_em", null);
      reativarAcesso(atual.aluno_id);
      // Quem nunca criou a senha perdeu o link na suspensão: manda um novo.
      const emails = temSenha(atual.aluno_id) ? 0 : (enfileirarEmail(atual.aluno_id, "acesso", agora), 1);
      return { detalhe: "Acesso devolvido (parcela em dia).", emails };
    }

    return { detalhe: `Pedido atualizado (status ${pedido.status}).`, emails: 0 };
  });
}

/**
 * Processa um aviso já autenticado. Cada pedido do aviso é aplicado e registrado; um erro
 * num pedido é registrado e repassado (a rota responde erro para a Cakto mostrar a falha).
 * Devolve quantos e-mails entraram na fila.
 */
export function processarEntrega(
  entrega: Entrega,
  aceitos: Aceitos,
  agora = new Date(),
  origem?: "assinatura" | "segredo",
): { emails: number } {
  // Mostra no admin como o aviso foi autenticado (ajuda a conferir a configuração).
  const via = origem === "assinatura" ? " [assinatura]" : origem === "segredo" ? " [segredo no corpo]" : "";
  if (entrega.tipo === "invalida") {
    registrarEvento({ evento: null, resultado: "ignorado", detalhe: entrega.motivo + via }, agora);
    return { emails: 0 };
  }
  if (entrega.tipo === "abandono") {
    registrarEvento(
      { evento: entrega.evento, resultado: "ignorado", detalhe: "Checkout abandonado (só registrado, nada a fazer)." + via },
      agora,
    );
    return { emails: 0 };
  }

  let emails = 0;
  for (const pedido of entrega.pedidos) {
    if (!pedidoDoCurso(pedido, aceitos)) {
      registrarEvento(
        {
          evento: entrega.evento,
          pedidoId: pedido.id,
          resultado: "ignorado",
          detalhe: `A oferta ${pedido.ofertaId ?? "?"} (${pedido.produtoNome ?? "produto sem nome"}) não é do curso. É normal no evento de teste da Cakto.${via}`,
        },
        agora,
      );
      continue;
    }
    try {
      const resultado = aplicarPedido(entrega.evento, pedido, agora);
      emails += resultado.emails;
      registrarEvento({ evento: entrega.evento, pedidoId: pedido.id, resultado: "processado", detalhe: resultado.detalhe + via }, agora);
    } catch (erro) {
      const mensagem = erro instanceof Error ? erro.message : String(erro);
      registrarEvento({ evento: entrega.evento, pedidoId: pedido.id, resultado: "erro", detalhe: mensagem }, agora);
      throw erro;
    }
  }
  return { emails };
}

// ---------------------------------------------------------------------------
// Consultas
// ---------------------------------------------------------------------------

export type SituacaoCompra =
  | { tipo: "nao-encontrada" }
  | { tipo: "aguardando-pagamento"; metodo: string | null }
  | { tipo: "recusada" }
  | { tipo: "liberada"; alunoId: number; email: string; temSenha: boolean; alunoRevogado: boolean }
  | { tipo: "retirada" };

/** A compra mais recente feita com este callback (o hash do cookie de quem comprou). */
export function situacaoDaCompra(callback: string): SituacaoCompra {
  const pedido = banco()
    .prepare(
      `SELECT p.status, p.metodo, p.aluno_id, p.acesso_liberado_em, p.acesso_suspenso_em, p.acesso_retirado_em,
              a.email, a.senha_hash IS NOT NULL AS tem_senha, a.acesso_revogado_em
       FROM pedidos p LEFT JOIN alunos a ON a.id = p.aluno_id
       WHERE p.callback = ?
       -- Uma compra ativa ganha de uma reembolsada, que ganha de uma ainda sem pagamento.
       ORDER BY (p.acesso_liberado_em IS NOT NULL AND p.acesso_retirado_em IS NULL) DESC,
                (p.acesso_liberado_em IS NOT NULL) DESC, p.atualizado_em DESC
       LIMIT 1`,
    )
    .get(callback) as
    | {
        status: string;
        metodo: string | null;
        aluno_id: number | null;
        acesso_liberado_em: string | null;
        acesso_suspenso_em: string | null;
        acesso_retirado_em: string | null;
        email: string | null;
        tem_senha: number | null;
        acesso_revogado_em: string | null;
      }
    | undefined;

  if (!pedido) return { tipo: "nao-encontrada" };
  if (pedido.acesso_retirado_em) return { tipo: "retirada" };
  if (pedido.acesso_liberado_em && pedido.aluno_id && pedido.email) {
    return {
      tipo: "liberada",
      alunoId: pedido.aluno_id,
      email: pedido.email,
      temSenha: pedido.tem_senha === 1,
      alunoRevogado: Boolean(pedido.acesso_revogado_em || pedido.acesso_suspenso_em),
    };
  }
  if (pedido.status === "waiting_payment") return { tipo: "aguardando-pagamento", metodo: pedido.metodo };
  if (["refused", "canceled"].includes(pedido.status)) return { tipo: "recusada" };
  return { tipo: "aguardando-pagamento", metodo: pedido.metodo };
}

export type LinhaVenda = {
  id: string;
  refId: string | null;
  status: string;
  ultimoEvento: string;
  email: string;
  nome: string | null;
  telefone: string | null;
  metodo: string | null;
  valorCentavos: number | null;
  criadoEm: string;
  atualizadoEm: string;
  alunoId: number | null;
  acesso: "liberado" | "suspenso" | "retirado" | "sem-acesso";
  emailCaktoFalhou: boolean;
  emailStatus: string | null;
  emailErro: string | null;
  emailId: number | null;
};

/** As vendas mais recentes, com a situação do acesso e do último e-mail do aluno. */
export function listarVendas(limite = 100): LinhaVenda[] {
  const linhas = banco()
    .prepare(
      `SELECT p.*, e.id AS email_id, e.status AS email_status, e.erro AS email_erro
       FROM pedidos p
       LEFT JOIN emails e ON e.id = (SELECT MAX(id) FROM emails WHERE aluno_id = p.aluno_id)
       ORDER BY p.criado_em DESC
       LIMIT ?`,
    )
    .all(limite) as Record<string, unknown>[];
  return linhas.map((l) => ({
    id: String(l.id),
    refId: (l.ref_id as string | null) ?? null,
    status: String(l.status),
    ultimoEvento: String(l.ultimo_evento),
    email: String(l.email),
    nome: (l.nome as string | null) ?? null,
    telefone: (l.telefone as string | null) ?? null,
    metodo: (l.metodo as string | null) ?? null,
    valorCentavos: (l.valor_centavos as number | null) ?? null,
    criadoEm: String(l.criado_em),
    atualizadoEm: String(l.atualizado_em),
    alunoId: (l.aluno_id as number | null) ?? null,
    acesso: l.acesso_retirado_em
      ? "retirado"
      : l.acesso_suspenso_em
        ? "suspenso"
        : l.acesso_liberado_em
          ? "liberado"
          : "sem-acesso",
    emailCaktoFalhou: Boolean(l.email_cakto_falhou_em),
    emailStatus: (l.email_status as string | null) ?? null,
    emailErro: (l.email_erro as string | null) ?? null,
    emailId: (l.email_id as number | null) ?? null,
  }));
}

export type LinhaEvento = {
  id: number;
  recebidoEm: string;
  evento: string | null;
  pedidoId: string | null;
  resultado: ResultadoEvento;
  detalhe: string | null;
};

/** Os avisos mais recentes. */
export function listarEventos(limite = 30): LinhaEvento[] {
  const linhas = banco()
    .prepare(
      "SELECT id, recebido_em, evento, pedido_id, resultado, detalhe FROM eventos_cakto ORDER BY id DESC LIMIT ?",
    )
    .all(limite) as {
    id: number;
    recebido_em: string;
    evento: string | null;
    pedido_id: string | null;
    resultado: ResultadoEvento;
    detalhe: string | null;
  }[];
  return linhas.map((l) => ({
    id: l.id,
    recebidoEm: l.recebido_em,
    evento: l.evento,
    pedidoId: l.pedido_id,
    resultado: l.resultado,
    detalhe: l.detalhe,
  }));
}

/** Números do topo da aba de vendas. */
export function resumoVendas(agora = new Date()): {
  pagas: number;
  aguardando: number;
  emailsComProblema: number;
  avisosComErro: number;
} {
  const db = banco();
  const contar = (sql: string, ...params: string[]) => Number((db.prepare(sql).get(...params) as { n: number }).n);
  return {
    pagas: contar("SELECT COUNT(*) AS n FROM pedidos WHERE acesso_liberado_em IS NOT NULL AND acesso_retirado_em IS NULL"),
    aguardando: contar("SELECT COUNT(*) AS n FROM pedidos WHERE status = 'waiting_payment'"),
    emailsComProblema: contar(
      `SELECT COUNT(*) AS n FROM emails WHERE status IN ('falhou', 'sem-provedor')
         AND id IN (SELECT MAX(id) FROM emails GROUP BY aluno_id)`,
    ),
    avisosComErro: contar(
      "SELECT COUNT(*) AS n FROM eventos_cakto WHERE resultado IN ('erro', 'recusado') AND recebido_em >= ?",
      agoraIso(new Date(agora.getTime() - 7 * DIA_MS)),
    ),
  };
}
