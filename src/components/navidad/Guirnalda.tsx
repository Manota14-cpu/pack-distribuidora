/**
 * Guirnalda de luces colgando debajo del menú. Cada foco titila a destiempo
 * (rojo, verde y dorado; los blancos no se verían sobre el fondo claro).
 */
const COLORES = ["var(--navidad)", "var(--green-primary)", "#e2b33a"];
const FOCOS = 28;

export default function Guirnalda() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-full z-30 h-5 overflow-hidden">
      {/* el cable: una onda que se repite */}
      <svg className="absolute inset-x-0 top-0 h-3 w-full" preserveAspectRatio="none" viewBox="0 0 280 10">
        <path
          d={`M 0 0 ${Array.from({ length: FOCOS }, (_, i) => `Q ${i * 10 + 5} 9 ${i * 10 + 10} 0`).join(" ")}`}
          fill="none"
          stroke="#55705e"
          strokeWidth="0.8"
        />
      </svg>
      <div className="absolute inset-x-0 top-[5px] flex justify-around">
        {Array.from({ length: FOCOS }, (_, i) => (
          <span
            key={i}
            className={`luz block h-2.5 w-1.5 rounded-b-full rounded-t-sm ${i % 2 ? "hidden sm:block" : ""}`}
            style={{ background: COLORES[i % 3], color: COLORES[i % 3], animationDelay: `${-(i * 0.37) % 2.4}s` }}
          />
        ))}
      </div>
    </div>
  );
}
