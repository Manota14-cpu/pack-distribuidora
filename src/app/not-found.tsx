import Link from "next/link";
import type { Metadata } from "next";
import { SearchX } from "lucide-react";
import { CATEGORIAS } from "@/lib/catalogo";

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20 text-center md:py-24">
      <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[var(--green-soft)] text-[var(--green-primary)]">
        <SearchX size={36} strokeWidth={1.75} />
      </span>
      <p className="mt-6 font-display text-sm font-bold uppercase tracking-[0.14em] text-[var(--green-primary)]">Error 404</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-[var(--text)] sm:text-4xl">Página no encontrada</h1>
      <p className="mx-auto mt-3 max-w-md text-[var(--text-muted)]">
        La página que buscás no existe o fue movida. Quizás el producto cambió de nombre: probá buscarlo en el catálogo.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/productos"
          className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-bold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
        >
          Ver productos
        </Link>
        <Link
          href="/"
          className="rounded-full border-2 border-[var(--green-primary)] px-6 py-2.5 text-sm font-semibold text-[var(--green-primary)] transition-colors hover:bg-[var(--green-primary)] hover:text-white"
        >
          Volver al inicio
        </Link>
      </div>
      <div className="mt-10">
        <p className="text-sm font-semibold text-[var(--text-muted)]">O mirá una categoría:</p>
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {CATEGORIAS.slice(0, 8).map((c) => (
            <Link
              key={c.slug}
              href={`/productos?categoria=${c.slug}`}
              className="rounded-full border border-[var(--gray)] bg-white px-4 py-2 text-sm font-medium transition-colors hover:border-[var(--green-primary)] hover:text-[var(--green-primary)]"
            >
              {c.nombre}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
