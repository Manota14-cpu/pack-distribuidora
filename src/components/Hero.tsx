import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Leaf } from "lucide-react";
import { plata, precioPor, type Producto } from "@/lib/catalogo";
import { STORE_INFO } from "@/lib/content";
import { WhatsAppIcon } from "./iconos/Marcas";
import ProductoImagen from "./tienda/ProductoImagen";
import flyer from "../../public/imagenes/pack-gastronomico.png";

const ATAJOS = [
  { href: "/productos?categoria=bolsas", label: "Bolsas" },
  { href: "/productos?categoria=bandejas-envases", label: "Bandejas y envases" },
  { href: "/productos?categoria=vasos", label: "Vasos" },
  { href: "/productos?categoria=eventos", label: "Cotillón" },
];

/**
 * Banner del inicio. A la derecha muestra productos reales de la tienda (con
 * foto, stock y precio de hoy); si todavía no hay suficientes con foto, vuelve
 * al flyer de Pack.
 */
export default function Hero({ productos, cantidad }: { productos: Producto[]; cantidad: number }) {
  const conProductos = productos.length >= 4;
  // "Más de 320": redondeado para abajo, así siempre es cierto aunque se dé de baja alguno.
  const mas = cantidad >= 20 ? Math.floor(cantidad / 10) * 10 : 0;

  return (
    <section className="relative overflow-hidden bg-[var(--green-primary)]">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--green-primary) 55%, white) 0%, transparent 70%)" }}
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 pb-10 pt-8 md:grid-cols-[1.05fr_0.95fr] md:px-6 md:pb-14 md:pt-10 lg:gap-14">
        {/* min-w-0: sin esto, las filas que se deslizan de costado ensanchan la grilla y la página se sale de la pantalla. */}
        <div className="min-w-0 animate-fade-up">
          <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[var(--green-primary)]">
            <Leaf size={13} />
            Minorista y mayorista · Rafaela, Santa Fe
          </span>
          <h1 className="font-display text-[2.15rem] font-bold leading-[1.05] tracking-tight text-balance text-white sm:text-5xl lg:text-[3.4rem]">
            Soluciones descartables, <span className="text-[var(--accent)]">siempre a mano.</span>
          </h1>
          <p className="mt-4 max-w-md text-base text-white/85 sm:text-lg">
            {mas ? (
              <>
                <strong className="font-semibold text-white">Más de {mas} productos</strong> para tu comercio, tu casa o
                tu evento, con precio y stock al día.
              </>
            ) : (
              "Bandejas, bolsas, vasos, film y cotillón para tu comercio, tu casa o tu evento."
            )}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/productos"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-7 py-3.5 text-base font-bold text-[var(--accent-ink)] shadow-[0_14px_30px_-12px_rgba(0,0,0,0.5)] transition-all hover:-translate-y-0.5 hover:bg-[var(--accent-hover)]"
            >
              Ver productos <ArrowRight size={18} />
            </Link>
            {/* En el celular ya está el botón flotante de WhatsApp: acá sería repetirlo. */}
            <a
              href={STORE_INFO.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full border-2 border-white/40 px-6 py-3 text-base font-semibold text-white transition-colors hover:border-white hover:bg-white/10 md:inline-flex"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" /> Pedir por WhatsApp
            </a>
          </div>
          <div className="-mx-5 mt-6 flex items-center gap-2 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
            <span className="shrink-0 text-xs font-medium text-white/70">Categorías:</span>
            {ATAJOS.map((a) => (
              <Link
                key={a.href}
                href={a.href}
                className="shrink-0 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-[var(--green-primary)]"
              >
                {a.label}
              </Link>
            ))}
          </div>
        </div>

        {conProductos ? (
          <div className="relative w-full min-w-0 md:max-w-[30rem] md:justify-self-end">
            <div
              aria-hidden
              className="absolute -inset-2 hidden rotate-2 rounded-[2rem] bg-[var(--accent)]/90 md:block"
            />
            <div className="relative md:rounded-[1.75rem] md:bg-white/95 md:p-3.5 md:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)]">
              <p className="mb-3 hidden items-center justify-between px-1 md:flex">
                <span className="font-display text-sm font-bold text-[var(--text)]">De nuestra tienda</span>
                <span className="rounded-full bg-[var(--green-soft)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--green-primary)]">
                  Precios de hoy
                </span>
              </p>
              {/* Celular: fila que se desliza. Desde tablet: grilla 2×2. */}
              <div className="-mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0">
                {productos.slice(0, 4).map((p, i) => (
                  <Link
                    key={p.id}
                    href={`/productos/${p.slug}`}
                    className="group w-[44%] shrink-0 snap-start rounded-2xl bg-white p-2 shadow-sm ring-1 ring-black/5 transition-all hover:-translate-y-0.5 hover:shadow-md md:w-auto"
                  >
                    <ProductoImagen
                      src={p.imagenes[0]}
                      nombre={p.nombre}
                      categoria={p.categoria}
                      priority={i < 2}
                      sizes="(min-width: 768px) 220px, 45vw"
                      className="aspect-square w-full !rounded-xl bg-[var(--gray-light)] md:aspect-[16/10]"
                    />
                    <div className="px-1 pb-1 pt-2">
                      <p className="line-clamp-2 min-h-[2.4em] text-xs font-semibold leading-snug text-[var(--text)] group-hover:text-[var(--green-primary)]">
                        {p.nombre}
                      </p>
                      <p className="mt-1 flex items-baseline gap-1">
                        <span className="font-display text-base font-bold text-[var(--text)]">{plata(p.precio)}</span>
                        <span className="text-[10px] text-[var(--text-muted)]">{precioPor(p)}</span>
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="relative mx-auto hidden w-full max-w-sm md:block md:max-w-md">
            <div className="absolute -inset-3 rotate-3 rounded-[2rem] bg-[var(--accent)]/90" aria-hidden />
            <Image
              src={flyer}
              alt="Pack gastronómico de Pack Distribuidora: vasos, platos, tenedores y servilletas descartables"
              priority
              sizes="(min-width: 768px) 420px, 90vw"
              className="relative rounded-[1.75rem] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)]"
            />
          </div>
        )}
      </div>
      <div className="tear-strip" />
    </section>
  );
}
