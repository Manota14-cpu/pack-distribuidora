/** Bolas de Navidad colgando del borde de arriba del banner, balanceándose. */
const BOLAS = [
  { pos: "left-[6%] md:left-[19%] xl:left-[25%]", hilo: 54, tam: 34, color: "var(--navidad)", delay: "0s" },
  { pos: "left-[22%] md:left-[27%] xl:left-[31%] hidden sm:block", hilo: 96, tam: 26, color: "var(--green-primary)", delay: "-1.2s" },
  { pos: "right-[22%] md:right-[27%] xl:right-[31%] hidden sm:block", hilo: 82, tam: 28, color: "var(--green-primary)", delay: "-2.1s" },
  { pos: "right-[6%] md:right-[19%] xl:right-[25%]", hilo: 46, tam: 38, color: "var(--navidad)", delay: "-0.6s" },
];

export default function Adornos() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-[5]">
      {BOLAS.map((b) => (
        <div key={b.pos} className={`balanceo absolute top-0 ${b.pos}`} style={{ animationDelay: b.delay }}>
          <svg width={b.tam} height={b.hilo + b.tam + 6} viewBox={`0 0 ${b.tam} ${b.hilo + b.tam + 6}`}>
            {/* hilo */}
            <line x1={b.tam / 2} y1="0" x2={b.tam / 2} y2={b.hilo} stroke="#b9c4bc" strokeWidth="1.5" />
            {/* gancho */}
            <rect x={b.tam / 2 - 5} y={b.hilo - 1} width="10" height="7" rx="1.5" fill="#d4af37" />
            {/* bola */}
            <circle cx={b.tam / 2} cy={b.hilo + 6 + b.tam / 2 - 1} r={b.tam / 2 - 1} fill={b.color} />
            {/* franja blanca y brillo */}
            <path
              d={`M 2 ${b.hilo + 6 + b.tam / 2 - 1} Q ${b.tam / 2} ${b.hilo + 6 + b.tam / 2 + 5} ${b.tam - 2} ${b.hilo + 6 + b.tam / 2 - 1}`}
              stroke="white"
              strokeOpacity="0.85"
              strokeWidth="2.5"
              fill="none"
            />
            <ellipse cx={b.tam * 0.34} cy={b.hilo + 6 + b.tam * 0.3} rx={b.tam * 0.1} ry={b.tam * 0.16} fill="white" opacity="0.6" />
          </svg>
        </div>
      ))}
    </div>
  );
}
