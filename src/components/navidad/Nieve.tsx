/**
 * Nieve cayendo sobre el banner. Copos en verde muy claro (sobre fondo blanco
 * la nieve blanca no se vería). Las posiciones salen de cuentas fijas y no de
 * Math.random, así el servidor y el navegador dibujan lo mismo.
 */
const COPOS = Array.from({ length: 36 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  size: 8 + ((i * 7) % 4) * 3,
  duration: 10 + ((i * 13) % 9),
  delay: -((i * 11) % 19),
  drift: ((i % 5) - 2) * 18,
  opacity: 0.45 + ((i * 3) % 5) / 10,
  // En el celular, la mitad: menos distracción y menos trabajo para el teléfono.
  soloGrande: i % 2 === 1,
}));

export default function Nieve() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {COPOS.map((c, i) => (
        <span
          key={i}
          className={`copo text-[color-mix(in_srgb,var(--green-primary)_28%,white)] ${c.soloGrande ? "hidden md:block" : ""}`}
          style={
            {
              left: `${c.left}%`,
              width: c.size,
              height: c.size,
              opacity: c.opacity,
              animationDuration: `${c.duration}s`,
              animationDelay: `${c.delay}s`,
              "--x-fin": `${c.drift}px`,
            } as React.CSSProperties
          }
        >
          <svg viewBox="-10 -10 20 20" className="h-full w-full" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            {[0, 60, 120].map((r) => (
              <g key={r} transform={`rotate(${r})`}>
                <line x1="0" y1="-9" x2="0" y2="9" />
                <line x1="-3" y1="-7" x2="0" y2="-4.5" />
                <line x1="3" y1="-7" x2="0" y2="-4.5" />
                <line x1="-3" y1="7" x2="0" y2="4.5" />
                <line x1="3" y1="7" x2="0" y2="4.5" />
              </g>
            ))}
          </svg>
        </span>
      ))}
    </div>
  );
}
