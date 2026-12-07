import type { Metadata } from "next";
import { Suspense } from "react";
import { FormPerfil, FormSenha } from "@/components/plataforma/ajuda/FormPerfil";
import { dataLonga } from "@/components/plataforma/formatar";
import { Icone } from "@/components/plataforma/Icones";
import { Cartao, Esqueleto, TituloPagina } from "@/components/plataforma/ui";
import { sair } from "@/plataforma/acoes/conta";
import { banco } from "@/plataforma/banco";
import { exigirAluno } from "@/plataforma/dal";
import { SENHA_MINIMA } from "@/plataforma/senhas";

export const metadata: Metadata = { title: "Perfil" };

export default function PaginaPerfil() {
  return (
    <div className="space-y-6">
      <TituloPagina titulo="Perfil" subtitulo="Seu nome, sua cor, sua meta. E a sua senha." />
      <Suspense
        fallback={
          <div className="tijolo p-6">
            <Esqueleto linhas={8} />
          </div>
        }
      >
        <Conteudo />
      </Suspense>
    </div>
  );
}

async function Conteudo() {
  const aluno = await exigirAluno();
  const conta = banco().prepare("SELECT criado_em FROM alunos WHERE id = ?").get(aluno.id) as { criado_em: string };

  return (
    <div className="grid items-start gap-6 xl:grid-cols-2">
      <Cartao titulo="Seus dados">
        <FormPerfil nome={aluno.nome} cor={aluno.cor} meta={aluno.metaSemanal} />
      </Cartao>

      <div className="space-y-6">
        <Cartao titulo="Trocar senha">
          <FormSenha senhaMinima={SENHA_MINIMA} />
        </Cartao>

        <Cartao titulo="Sua conta">
          <dl className="grid gap-3 text-[0.97rem] sm:grid-cols-2">
            <div>
              <dt className="text-tinta-suave">E-mail</dt>
              <dd className="font-semibold break-all">{aluno.email}</dd>
            </div>
            <div>
              <dt className="text-tinta-suave">Aluno desde</dt>
              <dd className="font-semibold">{dataLonga(conta.criado_em)}</dd>
            </div>
            {aluno.papel === "admin" && (
              <div>
                <dt className="text-tinta-suave">Papel</dt>
                <dd className="font-semibold">Administrador</dd>
              </div>
            )}
          </dl>
          <p className="mt-4 flex gap-2 rounded-[10px] bg-chao px-3.5 py-3 text-[0.9rem] text-tinta-suave">
            <Icone nome="cadeado" className="mt-0.5 size-4 shrink-0" />
            Guardamos só o seu nome, o seu e-mail e o seu progresso no curso. Nada disso aparece para outros alunos.
          </p>
          <form action={sair} className="mt-4">
            <button type="submit" className="botao botao-claro botao-pequeno">
              <Icone nome="sair" className="size-4" />
              Sair da conta
            </button>
          </form>
        </Cartao>
      </div>
    </div>
  );
}
