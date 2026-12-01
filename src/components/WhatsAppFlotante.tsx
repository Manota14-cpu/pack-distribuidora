"use client";

import { usePathname } from "next/navigation";
import { STORE_INFO } from "@/lib/content";
import { WhatsAppIcon } from "./iconos/Marcas";

/**
 * Botón de WhatsApp siempre a mano, abajo a la derecha. No aparece en el
 * checkout (ahí tapaba el botón de enviar en el celular) ni en el panel.
 */
export default function WhatsAppFlotante() {
  const pathname = usePathname();
  if (pathname.startsWith("/carrito") || pathname.startsWith("/admin")) return null;

  return (
    <a
      href={`${STORE_INFO.whatsapp}?text=${encodeURIComponent("Hola! Tengo una consulta.")}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
      className="group fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full bg-[#25d366] p-3.5 text-white shadow-[0_12px_28px_-8px_rgba(0,0,0,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#1ebe5b] md:bottom-6 md:right-6"
    >
      <WhatsAppIcon className="h-7 w-7" />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-bold transition-all duration-300 group-hover:max-w-40 group-hover:pr-1 md:inline">
        ¿Consultas? Escribinos
      </span>
    </a>
  );
}
