import Link from "next/link";

const ABAS = [
  { href: "/admin", rotulo: "Alunos" },
  { href: "/admin/vendas", rotulo: "Vendas" },
  { href: "/admin/ajuda", rotulo: "Pedidos de ajuda" },
] as const;

/** As abas do admin. `abertos` mostra quantos pedidos esperam resposta. */
export function AbasAdmin({ ativa, abertos }: { ativa: (typeof ABAS)[number]["href"]; abertos?: number }) {
  return (
    <nav aria-label="Seções do admin" className="flex flex-wrap gap-2.5">
      {ABAS.map((aba) => (
        <Link
          key={aba.href}
          href={aba.href}
          aria-current={ativa === aba.href ? "page" : undefined}
          className={`rounded-[10px] border-3 border-tinta px-4 py-2 font-semibold ${
            ativa === aba.href ? "bg-tinta text-papel" : "bg-papel hover:bg-amarelo-claro"
          }`}
        >
          {aba.rotulo}
          {aba.href === "/admin/ajuda" && abertos ? (
            <span className="ml-2 rounded-full border-2 border-current bg-vermelho px-1.5 text-[0.8rem] text-papel">{abertos}</span>
          ) : null}
        </Link>
      ))}
    </nav>
  );
}
