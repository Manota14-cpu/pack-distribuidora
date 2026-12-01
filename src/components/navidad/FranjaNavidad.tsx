"use client";

import { useNavidad } from "./useNavidad";

/** Franja de bastón de caramelo (rojo y blanco); solo en temporada. */
export default function FranjaNavidad({ className = "h-1.5" }: { className?: string }) {
  const navidad = useNavidad();
  if (!navidad) return null;
  return <div aria-hidden className={`franja-navidad w-full ${className}`} />;
}
