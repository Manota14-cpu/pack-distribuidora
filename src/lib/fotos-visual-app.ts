import "server-only";
import { CATALOGO_URL, normalizarCatalogo, type Producto } from "./catalogo";
import { VISUAL_APP_ORIGIN, VISUAL_APP_TIENDA } from "./visual-app";

/**
 * Fotos de los productos cargadas desde el panel de la web.
 *
 * Los productos son de Visual App: la web no los puede cambiar directamente. Lo
 * que hace es dejar la foto en el servidor de Visual App con la clave de la web
 * (se crea en Visual App → Configuración → Tienda web → «Cargar fotos desde tu
 * página»). El programa la trae en su próxima vuelta (cada pocos minutos,
 * mientras esté abierto), la suma al producto y la publica. Recién ahí aparece
 * en la tienda.
 */

const FOTOS_URL = `${VISUAL_APP_ORIGIN}/tienda/${VISUAL_APP_TIENDA}/fotos-web`;

/** Lo mismo que acepta Visual App. */
export const MAX_BYTES_FOTO = 1_000_000;
export const MAX_FOTOS_POR_PRODUCTO = 8;

export interface FotoPendiente {
  productoId: string;
  id: string;
  creado: string;
}

export function claveWeb(): string | null {
  const clave = process.env.VISUAL_APP_CLAVE_WEB?.trim();
  return clave && /^vaw_[a-f0-9]{48}$/.test(clave) ? clave : null;
}

async function pedir(camino: string, init: RequestInit = {}): Promise<Response> {
  const clave = claveWeb();
  if (!clave) throw new Error("Falta VISUAL_APP_CLAVE_WEB en la configuración de la web.");
  let res: Response;
  try {
    res = await fetch(`${FOTOS_URL}${camino}`, {
      ...init,
      headers: { ...init.headers, Authorization: `Bearer ${clave}` },
      cache: "no-store",
      signal: AbortSignal.timeout(30_000),
    });
  } catch {
    throw new Error("No se pudo hablar con Visual App. Probá de nuevo en un rato.");
  }
  if (!res.ok) {
    const datos = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(datos.error ?? `Visual App respondió ${res.status}.`);
  }
  return res;
}

/** El catálogo recién pedido (sin la caché de un minuto de las páginas públicas). */
export async function catalogoAlDia(): Promise<Producto[]> {
  const res = await fetch(CATALOGO_URL, { cache: "no-store", signal: AbortSignal.timeout(30_000) });
  if (!res.ok) throw new Error(`Visual App respondió ${res.status} al pedir el catálogo.`);
  return normalizarCatalogo(await res.json()).productos;
}

export async function fotosPendientes(): Promise<FotoPendiente[]> {
  const datos = (await (await pedir("")).json()) as { pendientes?: FotoPendiente[] };
  return Array.isArray(datos.pendientes) ? datos.pendientes : [];
}

export function formatoDeFoto(b: Uint8Array): "image/jpeg" | "image/png" | "image/webp" | null {
  if (b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b.length > 8 && [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a].every((x, i) => b[i] === x)) return "image/png";
  const ascii = (desde: number, hasta: number) => String.fromCharCode(...b.subarray(desde, hasta));
  if (b.length > 12 && ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return "image/webp";
  return null;
}

export async function subirFoto(productoId: string, foto: Uint8Array<ArrayBuffer>): Promise<"pendiente" | "publicada"> {
  const tipo = formatoDeFoto(foto);
  if (!tipo) throw new Error("Eso no es una foto (JPG, PNG o WebP).");
  const res = await pedir(`?producto=${encodeURIComponent(productoId)}`, {
    method: "POST",
    headers: { "Content-Type": tipo },
    body: foto,
  });
  const datos = (await res.json()) as { estado?: string };
  return datos.estado === "publicada" ? "publicada" : "pendiente";
}

export async function quitarFotoPendiente(productoId: string, id: string): Promise<void> {
  await pedir(`?producto=${encodeURIComponent(productoId)}&id=${encodeURIComponent(id)}`, { method: "DELETE" });
}
