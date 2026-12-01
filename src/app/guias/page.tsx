import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ProductVisual from "@/components/ProductVisual";

/** Ilustración de cada guía (las mismas de las categorías). */
const ICONO_GUIA: Record<string, string> = {
  "como-elegir-envase-para-delivery": "Package",
  "cuanto-comprar-para-tu-evento": "PartyPopper",
  "plastico-carton-o-biodegradable": "Layers",
};
import Link from "next/link";
import { ArrowRight, Clock, BookOpen } from "lucide-react";
import { GUIAS } from "@/lib/guias-content";

export const metadata: Metadata = {
  title: "Guías",
  description: "Guías prácticas sobre envases, descartables y cómo elegirlos según el uso.",
  alternates: {
    canonical: "/guias",
  },
};

export default function GuiasPage() {
  return (
    <>
    <PageHeader
      icono={BookOpen}
      etiqueta="Guías"
      titulo="Guías para elegir mejor"
      subtitulo="Notas prácticas para ayudarte a elegir envases y descartables según el uso que les vayas a dar."
    />
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="grid gap-5 md:grid-cols-3">
        {GUIAS.map((guia) => (
          <Link
            key={guia.slug}
            href={`/guias/${guia.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--gray)] bg-[var(--white)] transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-[0_16px_34px_-14px_rgba(6,59,24,0.3)]"
          >
            <ProductVisual
              icon={ICONO_GUIA[guia.slug] ?? "Package"}
              className="aspect-[16/9] w-full !rounded-none"
              iconClassName="h-16 w-16 transition-transform duration-300 group-hover:scale-110"
            />
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                <Clock size={13} />
                {guia.readTime} de lectura
              </div>
              <h2 className="mt-2 font-display text-lg font-bold leading-snug text-[var(--text)] transition-colors group-hover:text-[var(--green-primary)]">
                {guia.title}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text-muted)]">{guia.excerpt}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--green-primary)]">
                Leer guía <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
    </>
  );
}
