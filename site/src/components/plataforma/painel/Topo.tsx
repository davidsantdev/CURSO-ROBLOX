import Link from "next/link";
import { Icone } from "@/components/plataforma/Icones";
import { Avatar } from "@/components/plataforma/ui";
import { dataCurta } from "@/components/plataforma/formatar";
import { exigirAluno } from "@/plataforma/dal";
import { contarNaoLidas, listarNotificacoes } from "@/plataforma/notificacoes";
import { Sino } from "./Sino";

/** Busca (vai para /painel/busca), sino de avisos e o avatar do aluno. Precisa ficar dentro de Suspense. */
export async function Topo() {
  const aluno = await exigirAluno();
  const naoLidas = contarNaoLidas(aluno.id);
  const avisos = listarNotificacoes(aluno.id, 8).map((n) => ({
    id: n.id,
    tipo: n.tipo,
    titulo: n.titulo,
    texto: n.texto,
    link: n.link,
    quando: dataCurta(n.criadaEm),
    lida: n.lida,
  }));

  return (
    <div className="flex items-center gap-3">
      <BuscaDoTopo />
      <Sino naoLidas={naoLidas} avisos={avisos} />
      <Link
        href="/painel/perfil"
        className="flex shrink-0 items-center gap-2.5 rounded-[12px] py-1 pr-1 hover:bg-papel/60 sm:pr-2"
        aria-label={`Seu perfil: ${aluno.nome}`}
      >
        <Avatar nome={aluno.nome} cor={aluno.cor} tamanho="p" />
        <span className="hidden max-w-[10rem] truncate font-semibold sm:inline">{aluno.nome}</span>
      </Link>
    </div>
  );
}

/** O topo enquanto o aluno carrega: a mesma busca e espaços no lugar do sino e do avatar. */
export function TopoCarregando() {
  return (
    <div className="flex items-center gap-3">
      <BuscaDoTopo />
      <span className="size-11 shrink-0 animate-pulse rounded-[10px] bg-chao-2" />
      <span className="size-10 shrink-0 animate-pulse rounded-[10px] bg-chao-2 sm:w-36" />
    </div>
  );
}

function BuscaDoTopo() {
  return (
    <form action="/painel/busca" role="search" className="min-w-0 flex-1">
      <label htmlFor="busca-topo" className="sr-only">
        Buscar aulas e tarefas
      </label>
      <div className="flex h-11 max-w-xl items-center rounded-[12px] border-3 border-tinta bg-papel focus-within:outline-3 focus-within:outline-offset-3 focus-within:outline-azul">
        <input
          id="busca-topo"
          name="q"
          type="search"
          placeholder="Buscar aulas, tarefas…"
          className="min-w-0 flex-1 rounded-l-[10px] bg-transparent px-3.5 text-[0.98rem] focus-visible:outline-none"
        />
        <button type="submit" aria-label="Buscar" className="grid h-full w-11 shrink-0 place-items-center">
          <Icone nome="busca" className="size-5" />
        </button>
      </div>
    </form>
  );
}
