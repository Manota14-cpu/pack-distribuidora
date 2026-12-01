import Link from "next/link";
import { Mail, MapPin, Clock } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "./iconos/Marcas";
import { HELP_LINKS, MAPS_URL, STORE_INFO } from "@/lib/content";
import { CATEGORIAS } from "@/lib/catalogo";
import Logo from "./Logo";
import FranjaNavidad from "./navidad/FranjaNavidad";

export default function Footer() {
  return (
    <footer id="contacto" className="bg-[var(--green-primary)]">
      <FranjaNavidad />
      <div className="mx-auto max-w-7xl px-6 py-12 md:py-14 grid grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-10">
        <div className="col-span-2 lg:col-span-1">
          <Logo compact />
          <p className="mt-3 text-sm text-white/80 max-w-xs">
            Soluciones prácticas para el día a día.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a
              href={STORE_INFO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${STORE_INFO.instagramDisplay}`}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white hover:text-[var(--green-primary)] hover:scale-105 transition-all"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a
              href={STORE_INFO.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white hover:text-[var(--green-primary)] hover:scale-105 transition-all"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-4 text-white">Navegación</h4>
          <ul className="flex flex-col gap-2.5 text-sm text-white/80">
            <li><Link href="/" className="transition-colors hover:text-white">Inicio</Link></li>
            <li><Link href="/productos" className="transition-colors hover:text-white">Productos</Link></li>
            <li><Link href="/herramientas" className="transition-colors hover:text-white">Herramientas</Link></li>
            <li><Link href="/nosotros" className="transition-colors hover:text-white">Nosotros</Link></li>
            <li><Link href="/contacto" className="transition-colors hover:text-white">Contacto</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-4 text-white">Categorías</h4>
          <ul className="flex flex-col gap-2.5 text-sm text-white/80">
            {CATEGORIAS.slice(0, 7).map((c) => (
              <li key={c.slug}>
                <Link href={`/productos?categoria=${c.slug}`} className="transition-colors hover:text-white">
                  {c.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-4 text-white">Ayuda</h4>
          <ul className="flex flex-col gap-2.5 text-sm text-white/80">
            {HELP_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-4 text-white">Contacto</h4>
          <ul className="flex flex-col gap-3 text-sm text-white/80">
            <li className="flex items-center gap-2">
              <WhatsAppIcon className="h-[15px] w-[15px] text-white/70 shrink-0" />
              <a
                href={STORE_INFO.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                {STORE_INFO.whatsappDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={15} className="text-white/70 shrink-0" />
              <a href={`mailto:${STORE_INFO.email}`} className="break-all hover:text-white transition-colors">
                {STORE_INFO.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={15} className="text-white/70 shrink-0 self-start mt-0.5" />
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                {STORE_INFO.address}
                <br />
                {STORE_INFO.location}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Clock size={15} className="text-white/70 shrink-0 mt-0.5" />
              <span className="flex flex-col gap-0.5 text-xs leading-relaxed">
                <span>{STORE_INFO.hours.weekdays}</span>
                <span>{STORE_INFO.hours.saturday}</span>
                <span>{STORE_INFO.hours.sunday}</span>
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto max-w-7xl px-6 py-5 text-xs text-white/60 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>&copy; {new Date().getFullYear()} Pack Distribuidora. Todos los derechos reservados.</span>
          <span>Hecho para comercios y hogares de todo el país.</span>
        </div>
        <div className="mx-auto max-w-7xl px-6 pb-5 text-xs text-white/60 flex items-center justify-center sm:justify-end">
          <span>
            Sitio creado por{" "}
            <a
              href="https://visual-solution.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white/80 hover:text-white transition-colors"
            >
              Visual Solution
            </a>
            . Todos los derechos reservados.
          </span>
        </div>
      </div>
    </footer>
  );
}
