import Link from "next/link";
import { dataCurta, formatarMinutos, horasAproximadas, plural } from "@/components/plataforma/formatar";
import { Icone } from "@/components/plataforma/Icones";
import { Robozinho } from "@/components/plataforma/Robozinho";
import {
  AnelProgresso,
  BarraProgresso,
  Calendario,
  Cartao,
  CartaoNumero,
  EstadoVazio,
  FUNDO_FORTE,
  GraficoBarras,
  TEXTO_NO_FORTE,
} from "@/components/plataforma/ui";
import type { PedidoAjuda } from "@/plataforma/ajuda";
import type { AlunoLogado } from "@/plataforma/dal";
import type { Estatisticas } from "@/plataforma/estatisticas";
import { CONQUISTAS, conquistaPorId } from "@/plataforma/regras";

type Props = { aluno: AlunoLogado; e: Estatisticas; pedidos: PedidoAjuda[]; bemVindo: boolean };

/** A página inicial do aluno: resumo do dia, trilha, semana, módulos, calendário e próximos passos. */
export function Inicio({ aluno, e, pedidos, bemVindo }: Props) {
  const novo = e.aulas.concluidas === 0 && Object.keys(e.progressoPorAula).length === 0;

  return (
    <div className="space-y-6">
      {bemVindo && (
        <div role="status" className="tijolo-leve flex items-center gap-3 bg-verde-claro px-5 py-4">
          <Icone nome="estrela" className="size-6 shrink-0" />
          <p className="font-semibold">Sua conta está pronta! Seja bem-vindo à Kriazu.</p>
        </div>
      )}

      <header>
        <h1 className="titulo-secao text-[2rem] sm:text-[2.6rem]">
          {novo ? `Bem-vindo, ${aluno.primeiroNome}!` : `Bem-vindo de volta, ${aluno.primeiroNome}!`}
        </h1>
        <p className="mt-2 text-[1.06rem] text-tinta-suave">{fraseDoDia(e, novo)}</p>
      </header>

      {novo ? <ComecoGuiado e={e} /> : <PainelCompleto e={e} pedidos={pedidos} />}

      {novo && (
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <CartaoAjuda pedidos={pedidos} />
          <Cartao titulo="Seu mês">
            <CalendarioDoMes e={e} />
          </Cartao>
        </div>
      )}
    </div>
  );
}

function fraseDoDia(e: Estatisticas, novo: boolean): string {
  const { atual, ativoHoje } = e.sequencia;
  if (novo) return "Seu primeiro jogo começa com uma aula. Bora?";
  if (!e.continuar) return "Você concluiu a trilha inteira. Que orgulho!";
  if (atual >= 2 && ativoHoje) return `Você está há ${atual} dias seguidos estudando. Bora manter?`;
  if (atual >= 1 && !ativoHoje) return `Uma aula hoje mantém sua sequência de ${plural(atual, "dia", "dias")}.`;
  if (atual === 1) return "Você já estudou hoje. Amanhã tem mais!";
  return "Bora recomeçar? Uma aula hoje já conta.";
}

/* ---------- Aluno novo ---------- */

function ComecoGuiado({ e }: { e: Estatisticas }) {
  const primeira = e.continuar?.aula;
  const passos = [
    { icone: "play", titulo: "Assista à primeira aula", texto: "Uns 15 minutos para conhecer o Roblox Studio." },
    { icone: "tarefas", titulo: "Faça a tarefa da aula", texto: "É mão na massa: é assim que se aprende de verdade." },
    { icone: "fogo", titulo: "Volte amanhã", texto: "Um pouco por dia vira uma sequência. E vira um jogo." },
  ] as const;

  return (
    <section aria-labelledby="comeco-titulo" className="tijolo overflow-hidden bg-amarelo-claro">
      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center">
        <div>
          <h2 id="comeco-titulo" className="titulo-secao text-[1.7rem] sm:text-[2rem]">
            Seu começo em 3 passos
          </h2>
          <ol className="mt-6 space-y-4">
            {passos.map((passo, i) => (
              <li key={passo.titulo} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-[10px] border-3 border-tinta bg-papel font-mono text-lg font-bold">
                  {i + 1}
                </span>
                <span>
                  <span className="titulo-bloco block text-[1.08rem]">{passo.titulo}</span>
                  <span className="text-tinta-suave">{passo.texto}</span>
                </span>
              </li>
            ))}
          </ol>
          {primeira && (
            <Link href={`/painel/aulas/${primeira.id}`} className="botao mt-8">
              Começar a primeira aula
              <Icone nome="seta" className="size-5" />
            </Link>
          )}
        </div>
        <div aria-hidden="true" className="relative mx-auto hidden h-56 w-full max-w-sm lg:block">
          {/* Um obby de 4 plataformas subindo, com o robô no começo */}
          {["bg-amarelo", "bg-azul", "bg-vermelho", "bg-verde"].map((cor, i) => (
            <span
              key={cor}
              className={`absolute h-7 w-20 rounded-md border-3 border-tinta ${cor} shadow-[3px_3px_0_var(--color-tinta)]`}
              style={{ left: `${i * 24}%`, bottom: `${i * 22}%` }}
            />
          ))}
          <Robozinho className="absolute bottom-[13%] left-[3%] h-16 w-auto" />
        </div>
      </div>
    </section>
  );
}

/* ---------- Painel com progresso ---------- */

function PainelCompleto({ e, pedidos }: { e: Estatisticas; pedidos: PedidoAjuda[] }) {
  return (
    <>
      <section aria-label="Seus números" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <CartaoNumero
          rotulo="Aulas concluídas"
          valor={String(e.aulas.concluidas)}
          detalhe={`de ${e.aulas.total} aulas`}
          cor="verde"
          icone="check"
        />
        <CartaoNumero
          rotulo="Dias seguidos"
          valor={String(e.sequencia.atual)}
          detalhe={e.sequencia.maior > 0 ? `recorde: ${plural(e.sequencia.maior, "dia", "dias")}` : "comece hoje"}
          cor="vermelho"
          icone="fogo"
        />
        <CartaoNumero
          rotulo="Tarefas feitas"
          valor={String(e.tarefas.feitas)}
          detalhe={`de ${e.tarefas.total} tarefas`}
          cor="amarelo"
          icone="tarefas"
        />
        <CartaoNumero
          rotulo="Estudo na semana"
          valor={formatarMinutos(e.minutosEstudados.semana)}
          detalhe="nos últimos 7 dias"
          cor="azul"
          icone="relogio"
        />
      </section>

      <div className="grid gap-6 xl:grid-cols-12">
        <CartaoTrilha e={e} />
        <CartaoSemana e={e} />
      </div>

      <div className="grid items-start gap-6 md:grid-cols-2 xl:grid-cols-3">
        <CartaoModulos e={e} />
        <Cartao titulo="Seu mês">
          <CalendarioDoMes e={e} />
        </Cartao>
        <div className="md:col-span-2 xl:col-span-1">
          <CartaoTarefas e={e} />
        </div>
      </div>

      <div className="grid items-start gap-6 md:grid-cols-2">
        <CartaoConquistas e={e} />
        <CartaoAjuda pedidos={pedidos} />
      </div>
    </>
  );
}

function CartaoTrilha({ e }: { e: Estatisticas }) {
  const atual = e.continuar?.aula;
  const modulo = atual?.modulo;
  const { nivel } = e;
  const xpFaltando = nivel.proximo ? nivel.proximo.xpMinimo - e.xp : 0;

  return (
    <Cartao
      titulo="Sua trilha"
      acao={
        <Link href="/painel/trilha" className="link text-[0.95rem]">
          Ver a trilha toda
        </Link>
      }
      className="xl:col-span-7"
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
        <div className="shrink-0 self-center">
          <AnelProgresso valor={e.aulas.percentual / 100} tamanho={136} cor="verde" rotulo="Progresso da trilha">
            <span className="titulo-display text-[2rem]">{e.aulas.percentual}%</span>
          </AnelProgresso>
        </div>
        <div className="min-w-0 flex-1">
          <p className="titulo-bloco text-[1.3rem]">
            {e.aulas.aulasRestantes === 0 ? "Trilha completa!" : `Faltam ${plural(e.aulas.aulasRestantes, "aula", "aulas")}`}
          </p>
          <p className="text-tinta-suave">
            {e.aulas.aulasRestantes === 0
              ? "Você assistiu a todas as aulas do curso."
              : `Cerca de ${horasAproximadas(e.aulas.minutosRestantes)} de vídeo até o fim.`}
          </p>
          <div className="mt-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-[0.95rem]">
              <p className="font-semibold">
                Nível {nivel.atual.numero} · {nivel.atual.nome}
              </p>
              <p className="text-tinta-suave">{e.xp.toLocaleString("pt-BR")} XP</p>
            </div>
            <div className="mt-1.5">
              <BarraProgresso valor={nivel.progresso} cor="amarelo" rotulo="XP até o próximo nível" />
            </div>
            <p className="mt-1 text-[0.88rem] text-tinta-suave">
              {nivel.proximo
                ? `Faltam ${xpFaltando.toLocaleString("pt-BR")} XP para o nível ${nivel.proximo.numero}, ${nivel.proximo.nome}.`
                : "Você chegou ao nível máximo!"}
            </p>
          </div>
        </div>
      </div>

      {modulo && atual && (
        <div className="mt-6 rounded-[12px] border-3 border-dashed border-tinta/30 p-4">
          <p className="text-[0.88rem] font-semibold text-tinta-suave">
            Módulo {modulo.numero}: {modulo.titulo}
          </p>
          <ol className="mt-3 flex items-end gap-2 sm:gap-3">
            {modulo.aulas.map((aula, i) => {
              const feita = e.progressoPorAula[aula.id]?.concluida ?? false;
              const eAtual = aula.id === atual.id;
              return (
                <li key={aula.id} className="relative flex-1" style={{ marginBottom: `${i * 0.6}rem` }}>
                  {eAtual && <Robozinho className="absolute -top-9 left-1/2 h-9 w-auto -translate-x-1/2" />}
                  <Link
                    href={`/painel/aulas/${aula.id}`}
                    className={`flex h-10 items-center justify-center gap-1 rounded-md border-3 border-tinta text-[0.85rem] font-bold shadow-[3px_3px_0_var(--color-tinta)] ${
                      feita
                        ? `${FUNDO_FORTE[modulo.cor]} ${TEXTO_NO_FORTE[modulo.cor]}`
                        : eAtual
                          ? "bg-papel outline-3 outline-offset-2 outline-amarelo"
                          : "bg-papel"
                    }`}
                    aria-label={`Aula ${i + 1}: ${aula.titulo}${feita ? " (concluída)" : eAtual ? " (você está aqui)" : ""}`}
                  >
                    {feita ? <Icone nome="check" className="size-4" /> : i + 1}
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      )}

      <div className="mt-6">
        {atual ? (
          <Link href={`/painel/aulas/${atual.id}`} className="botao max-w-full">
            <span className="truncate">
              {e.continuar?.motivo === "em-andamento" ? "Continuar" : "Próxima aula"}: {atual.titulo}
            </span>
            <Icone nome="seta" className="size-5 shrink-0" />
          </Link>
        ) : (
          <Link href="/painel/certificado" className="botao">
            Ver meu certificado
            <Icone nome="certificado" className="size-5" />
          </Link>
        )}
      </div>
    </Cartao>
  );
}

function CartaoSemana({ e }: { e: Estatisticas }) {
  const { semanal, feitasNaSemana } = e.meta;
  return (
    <Cartao titulo="Sua semana" cor="estudio" className="xl:col-span-5">
      <GraficoBarras
        dados={e.semana.map((dia) => ({
          rotulo: dia.rotulo,
          valor: dia.minutos,
          destaque: dia.hoje,
          dica: `${dia.minutos} min${dia.aulasConcluidas ? ` · ${plural(dia.aulasConcluidas, "aula", "aulas")}` : ""}`,
        }))}
        unidade="min"
        escuro
      />
      <div className="mt-5 rounded-[10px] border-2 border-estudio-3 p-3.5">
        <div className="flex items-baseline justify-between gap-3 text-[0.95rem]">
          <p className="font-semibold">Meta da semana</p>
          <p className="text-papel/80">
            {feitasNaSemana} de {plural(semanal, "aula", "aulas")}
          </p>
        </div>
        <div className="mt-2">
          <BarraProgresso valor={feitasNaSemana / semanal} cor="amarelo" rotulo="Meta de aulas da semana" escuro />
        </div>
        <p className="mt-1.5 text-[0.85rem] text-papel/70">
          {feitasNaSemana >= semanal ? "Meta batida! Tudo o que vier agora é bônus." : "A semana começa no domingo."}
        </p>
      </div>
    </Cartao>
  );
}

function CartaoModulos({ e }: { e: Estatisticas }) {
  const emAndamento = e.modulos.filter((m) => m.estado === "em-andamento");
  const proximo = e.modulos.find((m) => m.estado === "nao-iniciado");
  // Os em andamento e o próximo; completa com os últimos concluídos para o cartão não ficar vazio.
  const concluidos = e.modulos.filter((m) => m.estado === "concluido").reverse();
  const exibidos = [...emAndamento, ...(proximo ? [proximo] : []), ...concluidos].slice(0, 5);

  return (
    <Cartao
      titulo="Módulos"
      acao={
        <Link href="/painel/trilha" className="link text-[0.95rem]">
          Todos
        </Link>
      }
    >
      <ul className="space-y-4">
        {exibidos.map(({ modulo, concluidas, total, percentual, estado }) => (
          <li key={modulo.id} className="flex items-center gap-3.5">
            <span
              className={`grid size-11 shrink-0 place-items-center rounded-[10px] border-3 border-tinta font-mono font-bold ${FUNDO_FORTE[modulo.cor]} ${TEXTO_NO_FORTE[modulo.cor]}`}
            >
              {String(modulo.numero).padStart(2, "0")}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <p className="truncate font-semibold">{modulo.titulo}</p>
                <p className="shrink-0 text-[0.85rem] text-tinta-suave">
                  {estado === "nao-iniciado" ? "próximo" : estado === "concluido" ? "concluído" : `${concluidas}/${total}`}
                </p>
              </div>
              <div className="mt-1.5">
                <BarraProgresso valor={percentual / 100} cor={modulo.cor} rotulo={`Progresso do módulo ${modulo.numero}`} tamanho="fina" />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Cartao>
  );
}

function CalendarioDoMes({ e }: { e: Estatisticas }) {
  const [ano, mes] = e.hoje.split("-").map(Number);
  return <Calendario ano={ano} mes={mes} hoje={e.hoje} diasAtivos={e.diasAtivos} />;
}

function CartaoTarefas({ e }: { e: Estatisticas }) {
  const pendentes = e.tarefas.pendentes.slice(0, 3);
  return (
    <Cartao
      titulo="Próximas tarefas"
      acao={
        <Link href="/painel/tarefas" className="link text-[0.95rem]">
          Ver todas
        </Link>
      }
    >
      {pendentes.length === 0 ? (
        <p className="text-tinta-suave">
          {e.aulas.concluidas === 0
            ? "As tarefas aparecem aqui quando você conclui as aulas."
            : "Tudo em dia! Cada aula nova traz uma tarefa."}
        </p>
      ) : (
        <ul className="space-y-2.5">
          {pendentes.map((aula) => (
            <li key={aula.id}>
              <Link
                href={`/painel/aulas/${aula.id}#tarefa`}
                className="flex items-center gap-3 rounded-[10px] border-2 border-chao-2 px-3 py-2.5 hover:border-tinta"
              >
                <Icone nome="tarefas" className="size-5 shrink-0" />
                <span className="min-w-0">
                  <span className="block truncate font-semibold">{aula.tarefa.titulo}</span>
                  <span className="block truncate text-[0.85rem] text-tinta-suave">{aula.titulo}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Cartao>
  );
}

function CartaoConquistas({ e }: { e: Estatisticas }) {
  const recentes = [...e.conquistas]
    .reverse()
    .slice(0, 3)
    .map((ganha) => ({ conquista: conquistaPorId(ganha.id), ganhaEm: ganha.ganhaEm }))
    .filter((item) => item.conquista);

  return (
    <Cartao
      titulo="Conquistas"
      acao={
        <Link href="/painel/conquistas" className="link text-[0.95rem]">
          {e.conquistas.length} de {CONQUISTAS.length}
        </Link>
      }
    >
      {recentes.length === 0 ? (
        <EstadoVazio titulo="A primeira está perto" texto="Conclua uma aula para ganhar a conquista Primeiro passo." />
      ) : (
        <ul className="space-y-2.5">
          {recentes.map(({ conquista, ganhaEm }) =>
            conquista ? (
              <li key={conquista.id} className="flex items-center gap-3">
                <span
                  className={`grid size-10 shrink-0 place-items-center rounded-[10px] border-3 border-tinta ${FUNDO_FORTE[conquista.cor]} ${TEXTO_NO_FORTE[conquista.cor]}`}
                >
                  <Icone nome={conquista.icone} className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-semibold">{conquista.titulo}</span>
                  <span className="block text-[0.85rem] text-tinta-suave">{dataCurta(ganhaEm)}</span>
                </span>
              </li>
            ) : null,
          )}
        </ul>
      )}
    </Cartao>
  );
}

function CartaoAjuda({ pedidos }: { pedidos: PedidoAjuda[] }) {
  const aguardando = pedidos.filter((p) => p.status === "aguardando").length;
  const respondidos = pedidos.filter((p) => p.status === "respondido").length;
  return (
    <section aria-labelledby="ajuda-titulo" className="tijolo bg-amarelo p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-[10px] border-3 border-tinta bg-papel">
          <Icone nome="ajuda" className="size-6" />
        </span>
        <div>
          <h2 id="ajuda-titulo" className="titulo-bloco text-xl">
            Travou? Peça ajuda
          </h2>
          <p className="mt-1 text-[0.97rem]">Pedir ajuda faz parte de aprender. O professor responde aqui mesmo.</p>
        </div>
      </div>
      {(aguardando > 0 || respondidos > 0) && (
        <ul className="mt-4 space-y-1 text-[0.95rem] font-semibold">
          {respondidos > 0 && <li>{plural(respondidos, "resposta nova para você", "respostas novas para você")}</li>}
          {aguardando > 0 && <li>{plural(aguardando, "pedido aguardando resposta", "pedidos aguardando resposta")}</li>}
        </ul>
      )}
      <Link href="/painel/ajuda" className="botao botao-claro botao-pequeno mt-4">
        {respondidos > 0 ? "Ver respostas" : "Pedir ajuda"}
      </Link>
    </section>
  );
}
