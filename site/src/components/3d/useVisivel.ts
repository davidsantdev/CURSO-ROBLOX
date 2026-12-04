"use client";

import { useEffect, useState, type RefObject } from "react";

/** Diz se o elemento está na tela. Usado para pausar o 3D quando ninguém está vendo. */
export function useVisivel(ref: RefObject<HTMLElement | null>, margem = "0px") {
  const [visivel, setVisivel] = useState(true);

  useEffect(() => {
    const elemento = ref.current;
    if (!elemento) return;
    const observador = new IntersectionObserver(
      ([entrada]) => setVisivel(entrada?.isIntersecting ?? true),
      { rootMargin: margem },
    );
    observador.observe(elemento);
    return () => observador.disconnect();
  }, [ref, margem]);

  return visivel;
}
