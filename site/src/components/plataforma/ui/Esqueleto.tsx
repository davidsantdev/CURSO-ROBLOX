type Props = { linhas?: number; className?: string };

// Larguras fixas (nada de aleatório: o esqueleto entra no HTML pré-renderizado e precisa ser estável).
const LARGURAS = ["100%", "92%", "84%", "96%", "72%"];

/**
 * Blocos cinza pulsando enquanto o conteúdo carrega. A primeira linha é mais alta, como um título.
 * Para o formato de um cartão, coloque dentro de <Cartao>.
 */
export function Esqueleto({ linhas = 3, className = "" }: Props) {
  const total = Math.max(1, Math.floor(linhas));

  return (
    <div role="status" className={`animate-pulse space-y-3 ${className}`}>
      {Array.from({ length: total }, (_, i) => (
        <div
          key={i}
          className={`rounded-md bg-chao-2 ${i === 0 && total > 1 ? "h-6" : "h-4"}`}
          style={{ width: i === 0 && total > 1 ? "45%" : i === total - 1 && total > 2 ? "60%" : LARGURAS[i % LARGURAS.length] }}
        />
      ))}
      <span className="sr-only">Carregando…</span>
    </div>
  );
}
