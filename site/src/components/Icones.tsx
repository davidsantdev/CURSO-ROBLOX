type Props = { className?: string };

export function IconeCheck({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <rect x="1.5" y="1.5" width="21" height="21" rx="5" fill="var(--color-verde)" stroke="var(--color-tinta)" strokeWidth="3" />
      <path d="M7 12.4l3.3 3.3L17 9" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconeX({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <rect x="1.5" y="1.5" width="21" height="21" rx="5" fill="var(--color-vermelho)" stroke="var(--color-tinta)" strokeWidth="3" />
      <path d="M8.3 8.3l7.4 7.4M15.7 8.3l-7.4 7.4" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** Sinal de mais dentro de um tijolo. Num details aberto, o sinal gira e vira um X (veja globals.css). */
export function IconeMais({ className }: Props) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect x="1.5" y="1.5" width="29" height="29" rx="7" fill="var(--color-amarelo)" stroke="var(--color-tinta)" strokeWidth="3" />
      <path className="icone-mais-traco" d="M16 9.5v13M9.5 16h13" fill="none" stroke="var(--color-tinta)" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}
