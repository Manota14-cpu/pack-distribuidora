import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, Navigation } from "lucide-react";
import { COMPANY_HISTORY, COMPANY_VALUES, MAPS_URL, STORE_INFO, TRUST_POINTS } from "@/lib/content";
import { WhatsAppIcon } from "@/components/iconos/Marcas";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Conocé Pack Distribuidora, la distribuidora de descartables de Rafaela con servicio minorista y mayorista, envíos a todo el país y stock permanente.",
  alternates: {
    canonical: "/nosotros",
  },
  openGraph: {
    type: "website",
    url: "/nosotros",
    title: "Nosotros — Pack Distribuidora",
    description:
      "Conocé Pack Distribuidora, la distribuidora de descartables de Rafaela con servicio minorista y mayorista, envíos a todo el país y stock permanente.",
  },
  twitter: {
    title: "Nosotros — Pack Distribuidora",
    description:
      "Conocé Pack Distribuidora, la distribuidora de descartables de Rafaela con servicio minorista y mayorista, envíos a todo el país y stock permanente.",
  },
};

export default function NosotrosPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[var(--green-primary)]">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-32 h-[30rem] w-[30rem] rounded-full opacity-40 blur-3xl"
          style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--green-primary) 55%, white) 0%, transparent 70%)" }}
        />
        <div className="relative mx-auto max-w-4xl px-6 pb-14 pt-14 text-center md:pb-20 md:pt-20">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[var(--green-primary)]">
            Quiénes somos
          </span>
          <h1 className="mt-5 font-display text-3xl font-bold leading-tight text-balance text-white sm:text-5xl">
            Tu distribuidora de descartables <span className="text-[var(--accent)]">de confianza</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-white/85 sm:text-lg">
            En Pack Distribuidora ayudamos a comercios, hogares y organizadores de eventos a resolver el día a día con
            productos descartables de calidad y un servicio cercano.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/productos"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3.5 text-sm font-bold text-[var(--accent-ink)] shadow-[0_10px_24px_-10px_rgba(0,0,0,0.4)] transition-all hover:-translate-y-0.5 hover:bg-[var(--accent-hover)]"
            >
              Ver productos <ArrowRight size={16} />
            </Link>
            <a
              href={STORE_INFO.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              <WhatsAppIcon className="h-4 w-4" /> Escribinos
            </a>
          </div>
        </div>
        <div className="tear-strip" />
      </section>

      {/* Historia */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--green-primary)]">
              Nuestra historia
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold text-[var(--text)] sm:text-3xl">
              Nacimos para simplificar la compra de descartables
            </h2>
            <p className="mt-4 leading-relaxed text-[var(--text-muted)]">{COMPANY_HISTORY}</p>
            <p className="mt-3 leading-relaxed text-[var(--text-muted)]">
              Sabemos que para un local gastronómico o un hogar, quedarse sin vasos o bolsas no es una opción. Por eso
              mantenemos un surtido amplio, con stock permanente y repuestos que llegan rápido.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {TRUST_POINTS.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2.5 text-sm text-[var(--text)]">
                  <Icon size={17} className="shrink-0 text-[var(--green-primary)]" />
                  {label}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {COMPANY_VALUES.slice(0, 4).map(({ icon: Icon, label }, i) => (
              <div
                key={label}
                className={`flex flex-col items-start gap-4 rounded-2xl p-6 ${
                  i === 0 || i === 3 ? "bg-[var(--green-primary)] text-white" : "bg-[var(--gray-light)]"
                }`}
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                    i === 0 || i === 3 ? "bg-white/15" : "bg-white"
                  }`}
                >
                  <Icon
                    size={20}
                    className={i === 0 || i === 3 ? "text-[var(--accent)]" : "text-[var(--green-primary)]"}
                    strokeWidth={1.75}
                  />
                </div>
                <h3 className="font-display text-base font-semibold leading-snug">{label}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visitanos */}
      <section className="bg-[var(--gray-light)]">
        <div className="mx-auto grid max-w-7xl items-stretch gap-8 px-6 py-16 md:grid-cols-[2fr_3fr] md:py-20">
          <div className="flex flex-col justify-center">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--green-primary)]">Visitanos</span>
            <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">Vení a retirar tu pedido</h2>
            <p className="mt-3 text-[var(--text-muted)]">
              Comprás online y lo retirás sin cargo en el local, o te acercás y lo elegís ahí.
            </p>
            <ul className="mt-6 flex flex-col gap-4 text-sm">
              <li className="flex gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[var(--green-primary)]">
                  <MapPin size={18} />
                </span>
                <span>
                  <span className="block font-semibold">{STORE_INFO.address}</span>
                  <span className="text-[var(--text-muted)]">{STORE_INFO.location}</span>
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[var(--green-primary)]">
                  <Clock size={18} />
                </span>
                <span className="flex flex-col text-[var(--text-muted)]">
                  <span>{STORE_INFO.hours.weekdays}</span>
                  <span>{STORE_INFO.hours.saturday}</span>
                  <span>{STORE_INFO.hours.sunday}</span>
                </span>
              </li>
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--green-primary)] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[var(--green-primary-hover)]"
              >
                <Navigation size={16} /> Cómo llegar
              </a>
              <a
                href={STORE_INFO.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--green-primary)] px-5 py-2.5 text-sm font-bold text-[var(--green-primary)] transition-colors hover:bg-[var(--green-primary)]/5"
              >
                <WhatsAppIcon className="h-4 w-4" /> Avisanos que venís
              </a>
            </div>
          </div>
          <div className="min-h-72 overflow-hidden rounded-3xl border border-[var(--gray)] bg-white p-2 shadow-[0_20px_40px_-25px_rgba(6,59,24,0.35)]">
            <iframe
              title={`Mapa: ${STORE_INFO.name}, ${STORE_INFO.address}, ${STORE_INFO.location}`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(STORE_INFO.mapsQuery)}&output=embed`}
              className="h-full min-h-72 w-full rounded-2xl border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="flex flex-col items-center rounded-3xl bg-[var(--accent-soft)] p-8 text-center ring-1 ring-[var(--accent)]/50 md:p-12">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">¿Querés saber más o hacer un pedido?</h2>
          <p className="mx-auto mt-2 max-w-lg text-[var(--text-muted)]">
            Respondemos consultas, armamos presupuestos y coordinamos envíos a todo el país.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={STORE_INFO.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--green-primary)] px-6 py-3.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[var(--green-primary-hover)]"
            >
              <WhatsAppIcon className="h-4 w-4" /> Chatear por WhatsApp
            </a>
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--green-primary)] px-6 py-3 text-sm font-bold text-[var(--green-primary)] transition-colors hover:bg-[var(--green-primary)]/5"
            >
              Formulario de contacto
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
