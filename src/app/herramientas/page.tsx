import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Link from "next/link";
import { BookOpen, Calculator } from "lucide-react";
import EventCalculator from "@/components/EventCalculator";
import RubroSelector from "@/components/RubroSelector";

export const metadata: Metadata = {
  title: "Herramientas",
  description:
    "Calculá cuánto necesitás para tu evento y encontrá el pack armado para tu rubro.",
  alternates: {
    canonical: "/herramientas",
  },
};

export default function HerramientasPage() {
  return (
    <>
    <PageHeader
      icono={Calculator}
      etiqueta="Herramientas"
      titulo="Te ayudamos a elegir"
      subtitulo="Dos formas rápidas de armar tu pedido: calculá cantidades para un evento o pedí un pack armado para tu rubro."
    />
    <div className="mx-auto max-w-4xl px-6 py-12">

      <div id="calculadora" className="scroll-mt-24">
        <EventCalculator />
      </div>

      <div id="tu-rubro" className="scroll-mt-24 mt-8">
        <RubroSelector />
      </div>

      <div className="mt-10 flex items-center justify-center gap-2 text-sm text-[var(--text-muted)]">
        <BookOpen size={16} className="text-[var(--green-primary)]" />
        <span>
          ¿Querés saber más sobre envases y descartables?{" "}
          <Link href="/guias" className="font-semibold text-[var(--green-primary)] hover:underline">
            Mirá nuestras guías
          </Link>
        </span>
      </div>
    </div>
    </>
  );
}
