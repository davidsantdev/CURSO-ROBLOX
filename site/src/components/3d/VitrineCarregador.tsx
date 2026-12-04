"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const VitrinePersonagem = dynamic(() => import("./VitrinePersonagem"), { ssr: false });

/** Só monta o 3D quando a seção está chegando perto da tela. */
export function VitrineCarregador() {
  const ref = useRef<HTMLDivElement>(null);
  const [montar, setMontar] = useState(false);

  useEffect(() => {
    const elemento = ref.current;
    if (!elemento) return;
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada?.isIntersecting) {
          setMontar(true);
          observador.disconnect();
        }
      },
      { rootMargin: "400px" },
    );
    observador.observe(elemento);
    return () => observador.disconnect();
  }, []);

  return (
    <div ref={ref} className="absolute inset-0">
      {montar && <VitrinePersonagem />}
    </div>
  );
}
