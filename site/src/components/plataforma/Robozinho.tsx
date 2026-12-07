/** O robô do site em 2D: marca "você está aqui" na trilha. Decorativo (aria-hidden). */
export function Robozinho({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 52" aria-hidden="true" className={className}>
      <g stroke="var(--color-tinta)" strokeWidth="2.5" strokeLinejoin="round">
        {/* antena */}
        <line x1="20" y1="9" x2="20" y2="4" strokeLinecap="round" />
        <circle cx="20" cy="4" r="3" fill="var(--color-amarelo)" />
        {/* cabeça com visor */}
        <rect x="8" y="9" width="24" height="17" rx="5" fill="#f4f6fa" />
        <rect x="12" y="14" width="16" height="7" rx="2" fill="#1b1f42" strokeWidth="2" />
        {/* corpo e braços */}
        <rect x="11" y="27" width="18" height="13" rx="3" fill="#f4f6fa" />
        <rect x="4" y="28" width="6" height="10" rx="2.5" fill="#f4f6fa" />
        <rect x="30" y="28" width="6" height="10" rx="2.5" fill="#f4f6fa" />
        {/* pernas */}
        <rect x="13" y="40" width="6" height="9" rx="2" fill="#2e3463" />
        <rect x="21" y="40" width="6" height="9" rx="2" fill="#2e3463" />
      </g>
      <rect x="15" y="16" width="3" height="3" rx="0.6" fill="#66e3ff" />
      <rect x="22" y="16" width="3" height="3" rx="0.6" fill="#66e3ff" />
      <rect x="18" y="31" width="4" height="4" rx="1" fill="var(--color-amarelo)" />
    </svg>
  );
}
