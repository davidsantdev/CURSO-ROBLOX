"use client";

import { useEffect } from "react";
import { adicionarTempoAcao, registrarVisitaAcao } from "@/plataforma/acoes/aulas";

const UM_MINUTO = 60_000;

/**
 * Registra a visita quando a aula abre e soma 1 minuto de estudo a cada minuto com a aba visível.
 * Não desenha nada. Fica no navegador para o prefetch da página não contar como visita.
 */
export function RegistrarEstudo({ aulaId }: { aulaId: string }) {
  useEffect(() => {
    registrarVisitaAcao(aulaId).catch(() => {});
    const relogio = window.setInterval(() => {
      if (document.visibilityState === "visible") adicionarTempoAcao(aulaId, 60).catch(() => {});
    }, UM_MINUTO);
    return () => window.clearInterval(relogio);
  }, [aulaId]);

  return null;
}
