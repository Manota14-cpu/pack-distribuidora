/** Moño rojo para la esquina de una tarjeta, como un regalo. */
export default function Mono({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 40 32" className={`pointer-events-none ${className}`}>
      <path d="M20 14 C 12 2, 2 4, 4 12 C 6 19, 14 17, 20 14 Z" fill="var(--navidad)" />
      <path d="M20 14 C 28 2, 38 4, 36 12 C 34 19, 26 17, 20 14 Z" fill="var(--navidad)" />
      <path d="M18 15 L 12 30 L 16 28 L 19 31 Z" fill="var(--navidad-hover)" />
      <path d="M22 15 L 28 30 L 24 28 L 21 31 Z" fill="var(--navidad-hover)" />
      <circle cx="20" cy="14" r="4" fill="var(--navidad-hover)" />
      <path d="M8 9 C 10 7, 13 7, 15 9" stroke="white" strokeOpacity="0.5" strokeWidth="1.2" fill="none" />
    </svg>
  );
}
