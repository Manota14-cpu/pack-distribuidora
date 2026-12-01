import Link from "next/link";
import { ArrowRight, Gift } from "lucide-react";
import { STORE_INFO } from "@/lib/content";
import { WhatsAppIcon } from "../iconos/Marcas";
import ProductVisual from "../ProductVisual";

const MESA = [
  { slug: "vasos", nombre: "Vasos", icono: "CupSoda" },
  { slug: "platos", nombre: "Platos", icono: "Disc" },
  { slug: "cubiertos", nombre: "Cubiertos", icono: "Utensils" },
  { slug: "servilletas", nombre: "Servilletas", icono: "StickyNote" },
  { slug: "eventos", nombre: "Cotillón", icono: "PartyPopper" },
  { slug: "bandejas-envases", nombre: "Bandejas", icono: "Package" },
];

/** Sección de temporada: armar la mesa de las fiestas. */
export default function EspecialFiestas() {
  return (
    <section className="relative overflow-hidden bg-[var(--navidad-soft)]">
      <div aria-hidden className="franja-navidad h-2 w-full" />
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-12 md:grid-cols-[1fr_1.2fr] md:py-16">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--navidad)] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-white">
            <Gift size={14} /> Especial fiestas
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Armá tu mesa de <span className="text-[var(--navidad)]">fin de año</span>
          </h2>
          <p className="mt-3 max-w-md text-[var(--text-muted)]">
            Vasos, platos, cubiertos, servilletas y cotillón para Navidad y Año Nuevo. Pedí con tiempo y retiralo sin cargo
            o te lo enviamos.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/productos?categoria=eventos"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--navidad)] px-6 py-3 text-sm font-bold text-white shadow-[0_12px_26px_-12px_rgba(200,16,46,0.7)] transition-all hover:-translate-y-0.5 hover:bg-[var(--navidad-hover)]"
            >
              Ver cotillón <ArrowRight size={16} />
            </Link>
            <a
              href={`${STORE_INFO.whatsapp}?text=${encodeURIComponent("Hola! Quiero armar un pedido para las fiestas.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--green-primary)] bg-white px-5 py-2.5 text-sm font-bold text-[var(--green-primary)] transition-colors hover:bg-[var(--green-primary)] hover:text-white"
            >
              <WhatsAppIcon className="h-4 w-4" /> Pedido grande para eventos
            </a>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {MESA.map((m, i) => (
            <Link
              key={m.slug}
              href={`/productos?categoria=${m.slug}`}
              className="group flex flex-col items-center gap-2 rounded-2xl bg-white p-3 text-center shadow-sm ring-1 ring-black/5 transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <ProductVisual
                icon={m.icono}
                variante={i % 2 ? "suave" : "verde"}
                className="aspect-[4/3] w-full"
                iconClassName="h-12 w-12 transition-transform group-hover:scale-110"
              />
              <span className="text-sm font-semibold group-hover:text-[var(--navidad)]">{m.nombre}</span>
            </Link>
          ))}
        </div>
      </div>
      <div aria-hidden className="franja-navidad h-2 w-full" />
    </section>
  );
}
