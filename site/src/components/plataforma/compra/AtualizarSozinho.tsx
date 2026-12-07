"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/**
 * Enquanto a página espera a confirmação do pagamento, busca a situação de novo sozinha:
 * a cada 4 segundos nos primeiros 2 minutos, depois a cada 15, por até 20 minutos.
 * Com a aba escondida não busca nada (volta a buscar quando a pessoa voltar).
 */
export function AtualizarSozinho() {
  const router = useRouter();

  useEffect(() => {
    const inicio = Date.now();
    let temporizador: ReturnType<typeof setTimeout>;
    const passo = () => {
      const passou = Date.now() - inicio;
      if (passou > 20 * 60_000) return;
      if (document.visibilityState === "visible") router.refresh();
      temporizador = setTimeout(passo, passou < 2 * 60_000 ? 4000 : 15_000);
    };
    temporizador = setTimeout(passo, 4000);
    const aoVoltar = () => {
      if (document.visibilityState === "visible") router.refresh();
    };
    document.addEventListener("visibilitychange", aoVoltar);
    return () => {
      clearTimeout(temporizador);
      document.removeEventListener("visibilitychange", aoVoltar);
    };
  }, [router]);

  return null;
}
