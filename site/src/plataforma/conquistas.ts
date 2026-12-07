// Entrega as conquistas novas do aluno, com um aviso no sino para cada uma.
// Quem chama: os registros de estudo (registros.ts) e o pedido de ajuda (ajuda.ts).
// estatisticasDoAluno só lê e nunca chama esta função, então não há recursão.
import { agoraIso, banco, transacao } from "./banco.ts";
import { estatisticasDoAluno } from "./estatisticas.ts";
import { criarNotificacao } from "./notificacoes.ts";
import { CONQUISTAS } from "./regras.ts";

/**
 * Calcula a base do aluno, grava as conquistas que ele acabou de ganhar, cria um aviso
 * (tipo "conquista", link /painel/conquistas) para cada uma e devolve os ids novos.
 * Conquista ganha nunca se perde, e a mesma nunca é entregue duas vezes.
 */
export function verificarConquistas(alunoId: number, agora = new Date()): string[] {
  return transacao(() => {
    const { base, conquistas } = estatisticasDoAluno(alunoId, agora);
    const jaGanhas = new Set(conquistas.map((conquista) => conquista.id));
    const inserir = banco().prepare(
      "INSERT OR IGNORE INTO conquistas_ganhas (aluno_id, conquista_id, ganha_em) VALUES (?, ?, ?)",
    );
    const novas: string[] = [];
    for (const conquista of CONQUISTAS) {
      if (jaGanhas.has(conquista.id) || !conquista.criterio(base)) continue;
      // A chave primária com OR IGNORE garante uma entrega só, mesmo com dois pedidos ao mesmo tempo.
      if (Number(inserir.run(alunoId, conquista.id, agoraIso(agora)).changes) === 0) continue;
      criarNotificacao(
        alunoId,
        {
          tipo: "conquista",
          titulo: `Conquista nova: ${conquista.titulo}!`,
          texto: conquista.descricao,
          link: "/painel/conquistas",
        },
        agora,
      );
      novas.push(conquista.id);
    }
    return novas;
  });
}
