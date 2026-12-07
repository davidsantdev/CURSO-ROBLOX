"use client";

import Link from "next/link";
import { useEffect } from "react";

/** Quando algo quebra numa página: explica, deixa tentar de novo e não perde a pessoa. */
export default function ErroDaPagina({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="pinos grid min-h-dvh place-items-center bg-chao p-4">
      <div className="tijolo w-full max-w-lg p-7 text-center sm:p-10">
        <h1 className="titulo-secao text-[1.9rem]">Ops, algo deu errado aqui</h1>
        <p className="mt-3 text-tinta-suave">
          Não foi nada que você fez. Tente de novo; se continuar, volte daqui a pouco.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" className="botao" onClick={reset}>
            Tentar de novo
          </button>
          <Link href="/" className="botao botao-claro">
            Ir para o início
          </Link>
        </div>
        {error.digest && <p className="mt-5 font-mono text-[0.8rem] text-tinta-suave">Código: {error.digest}</p>}
      </div>
    </main>
  );
}
