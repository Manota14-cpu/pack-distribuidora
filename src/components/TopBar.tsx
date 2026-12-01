"use client";

import { useEffect, useState } from "react";
import { Truck, Package, Store, Clock, ShieldCheck, Gift, TreePine } from "lucide-react";
import { useNavidad } from "./navidad/useNavidad";

const MESSAGES = [
  { icon: Truck, text: "Envíos a todo el país" },
  { icon: Package, text: "Atención mayorista y minorista" },
  { icon: Store, text: "Retiro sin cargo en Dopazo 99, Rafaela" },
  { icon: Clock, text: "Despacho en 24/48 hs" },
  { icon: ShieldCheck, text: "Compra 100% segura" },
];

/** En temporada navideña se suman adelante y la barra pasa a rojo. */
const MENSAJES_NAVIDAD = [
  { icon: TreePine, text: "¡Felices fiestas! Armá tu mesa de fin de año" },
  { icon: Gift, text: "Pedí con tiempo para Navidad y Año Nuevo" },
];

const INTERVAL = 3000;

export default function TopBar() {
  const navidad = useNavidad();
  const mensajes = navidad ? [...MENSAJES_NAVIDAD, ...MESSAGES] : MESSAGES;
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const cycle = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((i) => i + 1);
        setVisible(true);
      }, 300);
    }, INTERVAL);
    return () => clearInterval(cycle);
  }, []);

  const { icon: Icon, text } = mensajes[index % mensajes.length];

  return (
    <div
      className={`hidden md:block overflow-hidden ${
        navidad ? "bg-[var(--navidad)]" : "bg-white border-b border-[var(--green-primary)]/15"
      }`}
    >
      <div
        className={`mx-auto max-w-7xl px-6 py-2 flex items-center justify-center text-xs font-medium tracking-wide ${
          navidad ? "text-white" : "text-[var(--green-primary)]"
        }`}
      >
        <span
          className={`flex items-center gap-1.5 transition-all duration-300 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
          }`}
        >
          <Icon size={14} /> {text}
        </span>
      </div>
    </div>
  );
}
