import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { IconeMais } from "@/components/Icones";
import { FormAjuda } from "@/components/plataforma/ajuda/FormAjuda";
import { dataCurta } from "@/components/plataforma/formatar";
import { Icone } from "@/components/plataforma/Icones";
import { Cartao, Esqueleto, Etiqueta, TituloPagina } from "@/components/plataforma/ui";
import { site } from "@/conteudo";
import { aulaPorId } from "@/curso";
import { marcarPedidoResolvido } from "@/plataforma/acoes/ajuda";
import { listarPedidosDoAluno, type PedidoAjuda } from "@/plataforma/ajuda";
import { exigirAluno } from "@/plataforma/dal";
import { LIMITES, XP } from "@/plataforma/regras";

export const metadata: Metadata = { title: "Ajuda" };

const DICAS = [
  { titulo: "O que você fez", texto: "Os passos, na ordem. Ex.: colei o script dentro da peça e apertei Play." },
  { titulo: "O que esperava", texto: "Ex.: a plataforma sumir quando eu pisasse nela." },
  { titulo: "O que aconteceu", texto: "Ex.: nada aconteceu, ou apareceu um erro vermelho no Output." },
  { titulo: "Um pedaço do código", texto: "Cole o trecho ou a mensagem de erro. Ajuda muito!" },
];

const PERGUNTAS = [
  {
    pergunta: "Como funciona a sequência de dias?",
    resposta:
      "Todo dia em que você estuda conta: assistir a uma aula, fazer uma tarefa ou um quiz. Se passar um dia inteiro sem estudar, a sequência volta para zero, mas o seu recorde fica guardado.",
  },
  {
    pergunta: "O que é o XP e como subo de nível?",
    resposta: `Você ganha ${XP.aula} XP por aula concluída, ${XP.tarefa} por tarefa feita, ${XP.acertoQuiz} por acerto nos quizzes e ${XP.diaAtivo} por dia de estudo. São 6 níveis, de Novato do Studio a Lenda do Studio.`,
  },
  {
    pergunta: "Preciso fazer as aulas na ordem?",
    resposta:
      "Não é obrigatório: todas as aulas ficam liberadas. Mas a ordem da trilha foi pensada para cada módulo usar o que veio antes, então ela é o caminho mais fácil.",
  },
  {
    pergunta: "O vídeo não carrega. E agora?",
    resposta:
      "Atualize a página e confira a internet. Se continuar, peça ajuda aqui contando qual aula e qual navegador você usa.",
  },
  {
    pergunta: "Esqueci minha senha.",
    resposta: `Na tela de entrada, abra “Esqueci minha senha” e peça um link: ele chega no seu e-mail, vale por 7 dias e serve para criar outra senha. Se não chegar, escreva para ${site.emailContato}.`,
  },
  {
    pergunta: "Como falo com o professor?",
    resposta: `Pelo formulário desta página, que é o jeito mais rápido, ou pelo e-mail ${site.emailContato}.`,
  },
];

export default function PaginaAjuda({ searchParams }: PageProps<"/painel/ajuda">) {
  return (
    <div className="space-y-6">
      <TituloPagina
        titulo="Travou? A gente ajuda."
        subtitulo="Pedir ajuda faz parte de aprender. Todo criador de jogos trava às vezes: o importante é não ficar parado."
      />
      <Suspense
        fallback={
          <div className="tijolo p-6">
            <Esqueleto linhas={8} />
          </div>
        }
      >
        <Conteudo searchParams={searchParams} />
      </Suspense>

      <section aria-labelledby="faq-titulo">
        <h2 id="faq-titulo" className="titulo-secao text-[1.7rem]">
          Perguntas frequentes
        </h2>
        <div className="mt-4 space-y-3">
          {PERGUNTAS.map((item) => (
            <details key={item.pergunta} className="tijolo-leve bg-papel">
              <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 font-semibold">
                {item.pergunta}
                <IconeMais className="size-8 shrink-0" />
              </summary>
              <p className="px-5 pb-5 text-tinta-suave">{item.resposta}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}

async function Conteudo({ searchParams }: { searchParams: PageProps<"/painel/ajuda">["searchParams"] }) {
  const aluno = await exigirAluno();
  const { aula } = await searchParams;
  const aulaInicial = typeof aula === "string" && aulaPorId(aula) ? aula : "";
  const pedidos = listarPedidosDoAluno(aluno.id);

  return (
    <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <div className="space-y-6">
        <Cartao titulo="Pedir ajuda">
          <FormAjuda
            aulaInicial={aulaInicial}
            limites={{ assunto: LIMITES.assuntoAjuda, mensagem: LIMITES.mensagemAjuda }}
          />
        </Cartao>
        <Cartao titulo="Como pedir ajuda bem" cor="amarelo">
          <ol className="grid gap-3 sm:grid-cols-2">
            {DICAS.map((dica, i) => (
              <li key={dica.titulo} className="flex gap-3">
                <span className="grid size-8 shrink-0 place-items-center rounded-[8px] border-3 border-tinta bg-papel font-mono font-bold">
                  {i + 1}
                </span>
                <span className="text-[0.95rem]">
                  <span className="block font-semibold">{dica.titulo}</span>
                  {dica.texto}
                </span>
              </li>
            ))}
          </ol>
        </Cartao>
      </div>

      <Cartao titulo="Seus pedidos">
        {pedidos.length === 0 ? (
          <p className="text-tinta-suave">Você ainda não pediu ajuda. Quando pedir, a conversa aparece aqui.</p>
        ) : (
          <ul className="space-y-4">
            {pedidos.map((pedido) => (
              <ItemPedido key={pedido.id} pedido={pedido} />
            ))}
          </ul>
        )}
      </Cartao>
    </div>
  );
}

const STATUS = {
  aguardando: { rotulo: "Aguardando resposta", cor: "papel" },
  respondido: { rotulo: "Respondido", cor: "verde" },
  resolvido: { rotulo: "Resolvido", cor: "azul" },
} as const;

function ItemPedido({ pedido }: { pedido: PedidoAjuda }) {
  const aula = pedido.aulaId ? aulaPorId(pedido.aulaId) : undefined;
  const status = STATUS[pedido.status];
  return (
    <li className="rounded-[12px] border-3 border-tinta p-4">
      <div className="flex flex-wrap items-center gap-2">
        <Etiqueta cor={status.cor}>{status.rotulo}</Etiqueta>
        <span className="text-[0.85rem] text-tinta-suave">{dataCurta(pedido.criadoEm)}</span>
      </div>
      <p className="titulo-bloco mt-2 text-[1.05rem]">{pedido.assunto}</p>
      {aula && (
        <Link href={`/painel/aulas/${aula.id}`} className="text-[0.88rem] font-semibold underline underline-offset-4">
          Aula: {aula.titulo}
        </Link>
      )}
      <p className="mt-2 text-[0.95rem] whitespace-pre-line text-tinta-suave">{pedido.mensagem}</p>
      {pedido.resposta && (
        <div className="mt-3 rounded-[10px] border-2 border-tinta bg-verde-claro p-3.5">
          <p className="flex items-center gap-2 text-[0.88rem] font-bold">
            <Icone nome="mensagem" className="size-4" />
            Resposta do professor{pedido.respondidoEm ? ` · ${dataCurta(pedido.respondidoEm)}` : ""}
          </p>
          <p className="mt-1.5 text-[0.97rem] whitespace-pre-line">{pedido.resposta}</p>
        </div>
      )}
      {pedido.status === "respondido" && (
        <form action={marcarPedidoResolvido} className="mt-3">
          <input type="hidden" name="pedido" value={pedido.id} />
          <button type="submit" className="botao botao-mini">
            Resolvido!
          </button>
        </form>
      )}
    </li>
  );
}
