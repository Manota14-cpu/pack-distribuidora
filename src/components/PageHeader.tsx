import Link from "next/link";
import { ChevronRight, type LucideIcon } from "lucide-react";

/**
 * Encabezado común de las páginas internas (ayuda, guías, contacto...).
 * Antes cada una tenía un título suelto sobre blanco; con esta banda todas se
 * ven parte del mismo sitio y dicen dónde está el cliente.
 */
export default function PageHeader({
  icono: Icono,
  etiqueta,
  titulo,
  subtitulo,
  children,
}: {
  icono: LucideIcon;
  etiqueta: string;
  titulo: string;
  subtitulo?: string;
  /** Botones u otro contenido a la derecha (o abajo en el celular). */
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-[var(--gray)] bg-[var(--gray-light)]">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full bg-[var(--accent)]/25 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-[var(--green-primary)]/10 blur-3xl"
      />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 md:flex-row md:items-end md:justify-between md:py-14">
        <div className="max-w-2xl">
          <nav aria-label="Ubicación" className="mb-5 flex items-center gap-1 text-xs text-[var(--text-muted)]">
            <Link href="/" className="hover:text-[var(--green-primary)]">
              Inicio
            </Link>
            <ChevronRight size={13} />
            <span className="text-[var(--text)]">{titulo}</span>
          </nav>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[var(--green-primary)] ring-1 ring-[var(--gray)]">
            <Icono size={14} /> {etiqueta}
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            {titulo}
          </h1>
          {subtitulo && <p className="mt-3 text-base text-[var(--text-muted)] sm:text-lg">{subtitulo}</p>}
        </div>
        {children && <div className="shrink-0">{children}</div>}
      </div>
    </section>
  );
}
