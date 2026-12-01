import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { plata, precioPor, type Producto } from "@/lib/catalogo";
import { STORE_INFO } from "@/lib/content";
import { InstagramIcon, WhatsAppIcon } from "./iconos/Marcas";
import ProductoImagen from "./tienda/ProductoImagen";
import Nieve from "./navidad/Nieve";
import Adornos from "./navidad/Adornos";
import Mono from "./navidad/Mono";

const ATAJOS = [
  { href: "/productos?categoria=bolsas", label: "Bolsas" },
  { href: "/productos?categoria=bandejas-envases", label: "Bandejas y envases" },
  { href: "/productos?categoria=vasos", label: "Vasos" },
  { href: "/productos?categoria=eventos", label: "Cotillón" },
];

/** Rayos del "sol" de fondo: líneas que salen del centro. */
const RAYOS = Array.from({ length: 90 }, (_, i) => (i * 360) / 90);

/** Dónde flota cada producto en pantallas grandes (dos a cada lado). */
// A la izquierda dejan lugar para la tira vertical de redes.
const POSICIONES = [
  "left-[max(3%,4.5rem)] top-[14%] -rotate-6",
  "left-[max(7%,6.5rem)] bottom-[10%] rotate-3",
  "right-[max(3%,2rem)] top-[12%] rotate-6",
  "right-[max(7%,4rem)] bottom-[12%] -rotate-3",
];

function FichaProducto({
  p,
  className = "",
  priority = false,
  regalo = false,
}: {
  p: Producto;
  className?: string;
  priority?: boolean;
  /** En Navidad, un moño rojo en la esquina. */
  regalo?: boolean;
}) {
  return (
    <Link
      href={`/productos/${p.slug}`}
      className={`group block rounded-2xl bg-white p-2 shadow-[0_18px_40px_-18px_rgba(6,59,24,0.45)] ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:rotate-0 hover:shadow-[0_24px_50px_-18px_rgba(6,59,24,0.55)] ${className}`}
    >
      {regalo && <Mono className="absolute -right-3 -top-4 z-10 h-9 w-11 rotate-12" />}
      <ProductoImagen
        src={p.imagenes[0]}
        nombre={p.nombre}
        categoria={p.categoria}
        priority={priority}
        sizes="180px"
        className="aspect-square w-full !rounded-xl bg-[var(--gray-light)]"
      />
      <div className="px-1 pb-0.5 pt-2">
        <p className="line-clamp-2 text-xs font-semibold leading-snug text-[var(--text)] group-hover:text-[var(--green-primary)]">
          {p.nombre}
        </p>
        <p className="mt-1 flex items-baseline gap-1">
          <span className="font-display text-base font-bold text-[var(--text)]">{plata(p.precio)}</span>
          <span className="text-[10px] text-[var(--text-muted)]">{precioPor(p)}</span>
        </p>
      </div>
    </Link>
  );
}

/**
 * Banner del inicio, tipográfico: "descartables" gigante en amarillo detrás,
 * un sol de líneas que gira despacio y el título encima. En pantallas grandes
 * flotan a los costados productos reales de la tienda (foto, stock y precio de
 * hoy); en el celular van en una fila debajo.
 */
export default function Hero({
  productos,
  cantidad,
  navidad = false,
}: {
  productos: Producto[];
  cantidad: number;
  /** Temporada navideña (lib/temporada.ts): rojo, nieve, bolas y moños. */
  navidad?: boolean;
}) {
  const fichas = productos.slice(0, 4);
  // "Más de 320": redondeado para abajo, así siempre es cierto aunque se dé de baja alguno.
  const mas = cantidad >= 20 ? Math.floor(cantidad / 10) * 10 : 0;

  return (
    <section className="relative overflow-hidden bg-white">
      {/* Grilla de líneas verticales muy suaves, como papel de diseño. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: "linear-gradient(to right, color-mix(in srgb, var(--green-primary) 7%, transparent) 1px, transparent 1px)",
          backgroundSize: "clamp(80px, 10vw, 140px) 100%",
        }}
      />
      {navidad && <Nieve />}
      {navidad && <Adornos />}
      {/* Puntitos sueltos */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {["left-[18%] top-[22%]", "left-[42%] top-[12%]", "right-[24%] top-[30%]", "left-[30%] bottom-[18%]", "right-[16%] bottom-[26%]", "left-[62%] bottom-[10%]"].map(
          (pos) => (
            <span key={pos} className={`absolute h-1.5 w-1.5 rounded-full bg-[var(--green-primary)]/70 ${pos}`} />
          )
        )}
      </div>

      {/* Redes y ubicación en vertical, a la izquierda (como en una revista). */}
      <div className="absolute left-5 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-5 text-[var(--text-muted)] lg:flex">
        <a href={STORE_INFO.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-[var(--green-primary)]">
          <InstagramIcon className="h-4 w-4" />
        </a>
        <a href={STORE_INFO.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="hover:text-[var(--green-primary)]">
          <WhatsAppIcon className="h-4 w-4" />
        </a>
        <span className="h-10 w-px bg-[var(--gray)]" />
        <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] [writing-mode:vertical-rl] rotate-180">
          <MapPin size={12} className="rotate-90" /> Rafaela · Santa Fe
        </span>
      </div>

      <div className="relative mx-auto flex min-h-[28rem] max-w-7xl flex-col items-center justify-center px-5 pb-8 pt-8 md:min-h-[34rem] md:pb-14 md:pt-14">
        {/* Productos flotando (pantallas grandes) */}
        {fichas.length === 4 &&
          fichas.map((p, i) => (
            <FichaProducto
              key={p.id}
              p={p}
              priority={i < 2}
              // Solo las de arriba: el moño de las de abajo tapaba el precio de la de encima.
              regalo={navidad && i % 2 === 0}
              className={`absolute z-20 hidden w-40 xl:block 2xl:w-44 ${POSICIONES[i]}`}
            />
          ))}

        <div className="relative z-10 max-w-3xl text-center animate-fade-up">
          {navidad ? (
            <span className="relative z-10 inline-flex items-center gap-1.5 rounded-full bg-[var(--navidad)] px-3.5 py-1.5 text-xs font-semibold text-white shadow-[0_8px_20px_-10px_rgba(200,16,46,0.8)]">
              ¡Felices fiestas! · Minorista y mayorista
            </span>
          ) : (
            <span className="relative z-10 inline-flex items-center gap-1.5 rounded-full bg-[var(--green-primary)] px-3.5 py-1.5 text-xs font-semibold text-white">
              Minorista y mayorista · Rafaela, Santa Fe
            </span>
          )}
          {/* El sol y la palabra gigante van atados al título (como en la referencia),
              no a toda la sección: así no quedan detrás del texto chico ni de los botones. */}
          <div className="relative mt-5">
            <svg
              aria-hidden
              viewBox="-100 -100 200 200"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 opacity-70 motion-safe:animate-[spin_90s_linear_infinite] md:h-[40rem] md:w-[40rem]"
            >
              {RAYOS.map((a) => (
                <line
                  key={a}
                  x1="0"
                  y1="-40"
                  x2="0"
                  y2="-96"
                  stroke={navidad ? "var(--navidad)" : "var(--accent)"}
                  strokeWidth={navidad ? "0.35" : "0.45"}
                  strokeLinecap="round"
                  transform={`rotate(${a})`}
                />
              ))}
            </svg>
            <p
              aria-hidden
              className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-display font-bold leading-none tracking-[-0.06em] text-[34vw] md:text-[22vw] xl:text-[17.5rem] ${
                navidad ? "text-[color-mix(in_srgb,var(--navidad)_82%,white)]" : "text-[var(--accent)]"
              }`}
            >
              descartables
            </p>
            <h1 className="relative font-display text-[2.4rem] font-bold leading-[1.02] tracking-tight text-balance text-[var(--text)] sm:text-6xl lg:text-7xl">
              Soluciones descartables,{" "}
              <span className="text-[var(--green-primary)]">siempre a mano.</span>
            </h1>
          </div>
          <div className="relative mt-6">
            {/* Halo blanco: el texto chico y los botones se leen limpios sobre los rayos. */}
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-x-16 -inset-y-8"
              style={{ background: "radial-gradient(ellipse at center, white 55%, rgba(255,255,255,0.85) 70%, transparent 85%)" }}
            />
            <div className="relative">
          <p className="mx-auto max-w-xl text-base text-[var(--text)]/80 sm:text-lg">
            {mas ? (
              <>
                <strong className="font-bold text-[var(--text)]">Más de {mas} productos</strong> para tu comercio, tu casa o tu
                evento, con precio y stock al día.
              </>
            ) : (
              "Bandejas, bolsas, vasos, film y cotillón para tu comercio, tu casa o tu evento."
            )}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/productos"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--green-primary)] px-7 py-3.5 text-base font-bold text-white shadow-[0_14px_30px_-12px_rgba(6,59,24,0.6)] transition-all hover:-translate-y-0.5 hover:bg-[var(--green-primary-hover)]"
            >
              Ver productos <ArrowRight size={18} />
            </Link>
            {/* En el celular ya está el botón flotante de WhatsApp: acá sería repetirlo. */}
            <a
              href={STORE_INFO.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full border-2 border-[var(--text)] bg-white px-6 py-3 text-base font-semibold text-[var(--text)] transition-colors hover:bg-[var(--text)] hover:text-white md:inline-flex"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" /> Pedir por WhatsApp
            </a>
          </div>
          <div className="-mx-5 mt-6 flex items-center gap-2 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:flex-wrap md:justify-center md:px-0">
            <span className="shrink-0 text-xs font-medium text-[var(--text-muted)]">Categorías:</span>
            {ATAJOS.map((a) => (
              <Link
                key={a.href}
                href={a.href}
                className="shrink-0 rounded-full border border-[var(--gray)] bg-white/90 px-3 py-1.5 text-xs font-semibold text-[var(--text)] backdrop-blur transition-colors hover:border-[var(--green-primary)] hover:text-[var(--green-primary)]"
              >
                {a.label}
              </Link>
            ))}
          </div>
            </div>
          </div>
        </div>

        {/* Celular y tablet: los mismos productos en una fila que se desliza. */}
        {fichas.length === 4 && (
          <div className="relative z-10 -mx-5 mt-4 flex w-[calc(100%+2.5rem)] snap-x gap-3 overflow-x-auto px-5 pb-2 pt-5 [scrollbar-width:none] xl:hidden">
            {fichas.map((p) => (
              <FichaProducto key={p.id} p={p} regalo={navidad} className="relative w-[42%] shrink-0 snap-start sm:w-[30%] md:w-[23%]" />
            ))}
          </div>
        )}
      </div>
      <div className="tear-strip" />
    </section>
  );
}
