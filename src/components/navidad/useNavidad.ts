"use client";

import { useSyncExternalStore } from "react";
import { esNavidad } from "@/lib/temporada";

const sinSuscripcion = () => () => {};

/**
 * Para componentes del navegador que viven en el layout (encabezado, pie):
 * el layout se arma una sola vez al publicar, así que la fecha se mira acá,
 * en el navegador. En el servidor da false y enseguida se actualiza.
 */
export function useNavidad(): boolean {
  return useSyncExternalStore(sinSuscripcion, () => esNavidad(), () => false);
}
