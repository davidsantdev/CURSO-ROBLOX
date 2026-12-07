import type { Metadata } from "next";
import { io } from "next/cache";
import { cookies } from "next/headers";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { AtualizarSozinho } from "@/components/plataforma/compra/AtualizarSozinho";
import { BotaoCriarSenha } from "@/components/plataforma/compra/BotaoCriarSenha";
import { FormPedirLink } from "@/components/plataforma/entrada/FormPedirLink";
import { MolduraEntrada } from "@/components/plataforma/entrada/MolduraEntrada";
import { mascararEmail } from "@/components/plataforma/formatar";
import { site } from "@/conteudo";
import { callbackDoSegredo, segredoDeCompraValido } from "@/plataforma/cakto";
import { provedorDeEmail } from "@/plataforma/emails";
import { COOKIE_COMPRA } from "@/plataforma/integracoes";
import { situacaoDaCompra } from "@/plataforma/pedidos";

export const metadata: Metadata = {
  title: "Sua compra | Kriazu",
  robots: { index: false },
};

/**
 * Para onde a Cakto manda quem pagou (configure em Produto > Checkout > página de obrigado).
 * Reconhece a compra pelo cookie gravado em /comprar e, quando o pagamento é confirmado,
 * deixa criar a senha na hora, sem esperar o e-mail.
 */
export default function PaginaObrigado() {
  return (
    <MolduraEntrada titulo="Obrigado pela confiança!">
      <Suspense
        fallback={
          <Cartao titulo="Conferindo a sua compra…">
            <p className="text-tinta-suave">Só um instante.</p>
          </Cartao>
        }
      >
        <Situacao />
      </Suspense>
    </MolduraEntrada>
  );
}

function Cartao({ titulo, children, cor }: { titulo: string; children: ReactNode; cor?: string }) {
  return (
    <section className={`tijolo p-6 sm:p-8 ${cor ?? ""}`} aria-live="polite">
      <h2 className="titulo-secao text-[1.8rem] leading-tight">{titulo}</h2>
      <div className="mt-3 space-y-4">{children}</div>
    </section>
  );
}

function Contato() {
  return (
    <p className="text-[0.95rem] text-tinta-suave">
      Precisa de ajuda? Escreva para{" "}
      <a className="link text-tinta" href={`mailto:${site.emailContato}`}>
        {site.emailContato}
      </a>
      .
    </p>
  );
}

function NaoChegou({ titulo = "Não chegou o e-mail?" }: { titulo?: string }) {
  return (
    <details className="rounded-[10px] border-3 border-dashed border-tinta/40 px-4 py-3">
      <summary className="cursor-pointer font-semibold">{titulo}</summary>
      <div className="mt-3 space-y-3">
        <p className="text-[0.95rem] text-tinta-suave">
          Confira o spam e a aba Promoções. Se não estiver lá, peça outro link:
        </p>
        <FormPedirLink id="obrigado-link" />
      </div>
    </details>
  );
}

async function Situacao() {
  const segredo = (await cookies()).get(COOKIE_COMPRA)?.value;
  // Daqui para baixo tem banco e relógio: é por pedido, nunca no prerender.
  await io();
  const comEmail = provedorDeEmail() !== null;

  if (!segredoDeCompraValido(segredo)) {
    // Outro navegador ou aparelho (o Pix pago no celular, por exemplo): o caminho é o e-mail.
    return (
      <Cartao titulo="Seu acesso está a caminho">
        <p>
          Assim que o pagamento for confirmado, mandamos o link de acesso para o e-mail que você usou na compra. No Pix e
          no cartão, isso leva poucos minutos; no boleto, até 2 dias úteis.
        </p>
        <NaoChegou />
        <Contato />
      </Cartao>
    );
  }

  const situacao = situacaoDaCompra(callbackDoSegredo(segredo));

  switch (situacao.tipo) {
    case "nao-encontrada":
      return (
        <Cartao titulo="Confirmando o seu pagamento…">
          <AtualizarSozinho />
          <p>
            Esta página se atualiza sozinha. No Pix e no cartão, a confirmação costuma chegar em menos de um minuto.
          </p>
          <p className="text-[0.95rem] text-tinta-suave">
            Pode fechar a página se quiser: o link de acesso também vai para o seu e-mail. Ainda não terminou o
            pagamento?{" "}
            <a className="link text-tinta" href="/comprar">
              Voltar para o pagamento
            </a>
            .
          </p>
          <Contato />
        </Cartao>
      );

    case "aguardando-pagamento":
      return (
        <Cartao titulo="Falta só o pagamento">
          <AtualizarSozinho />
          <p>
            {situacao.metodo ? `Recebemos o pedido (${situacao.metodo}). ` : "Recebemos o pedido. "}
            Assim que o pagamento cair, o acesso é liberado aqui mesmo e no seu e-mail.
          </p>
          <p className="text-[0.95rem] text-tinta-suave">
            O Pix costuma cair na hora. O boleto leva até 2 dias úteis: nesse caso, pode fechar a página e esperar o
            e-mail.
          </p>
          <Contato />
        </Cartao>
      );

    case "recusada":
      return (
        <Cartao titulo="O pagamento não foi aprovado">
          <p>
            Nada foi cobrado. Isso acontece com cartão sem limite, dados digitados errado ou Pix que venceu. Você pode
            tentar de novo, com outro cartão ou no Pix.
          </p>
          <a className="botao w-full" href="/comprar">
            Tentar de novo
          </a>
          <Contato />
        </Cartao>
      );

    case "retirada":
      return (
        <Cartao titulo="Esta compra foi cancelada">
          <p>O pagamento desta compra foi devolvido ou contestado, então o acesso foi encerrado.</p>
          <Contato />
        </Cartao>
      );

    case "liberada":
      if (situacao.alunoRevogado) {
        return (
          <Cartao titulo="Seu acesso está pausado">
            <p>Fale com a gente para entender o que aconteceu e liberar de novo.</p>
            <Contato />
          </Cartao>
        );
      }
      if (situacao.temSenha) {
        return (
          <Cartao titulo="Pagamento confirmado! 🎉">
            <p>
              Seu acesso está liberado. Entre com <strong>{situacao.email}</strong> e a sua senha.
            </p>
            <Link href="/entrar" className="botao w-full text-lg">
              Entrar no {site.marca}
            </Link>
            <NaoChegou titulo="Esqueceu a senha?" />
          </Cartao>
        );
      }
      return (
        <Cartao titulo="Pagamento confirmado! 🎉">
          <p>
            Seu acesso ao {site.marca} está liberado. Falta só criar a sua senha, e já dá para começar a primeira aula.
          </p>
          <BotaoCriarSenha />
          <p className="text-[0.95rem] text-tinta-suave">
            {comEmail
              ? `Também mandamos um link para ${mascararEmail(situacao.email)}, caso queira criar a senha em outro computador.`
              : `A conta usa o e-mail ${mascararEmail(situacao.email)}.`}{" "}
            Quem vai fazer o curso é outra pessoa? Crie a senha junto com ela: dá para colocar o nome dela na próxima tela.
          </p>
          {comEmail && <NaoChegou />}
        </Cartao>
      );
  }
}
