"use server";

import { revalidatePath } from "next/cache";
import { isAdminAuthed } from "@/lib/admin-auth";
import { MAX_BYTES_FOTO, quitarFotoPendiente, subirFoto } from "@/lib/fotos-visual-app";

export type ResultadoFoto = { ok: true; estado: "pendiente" | "publicada" } | { ok: false; mensaje: string };

const ID_PRODUCTO = /^[A-Za-z0-9_-]{1,64}$/;
const ID_FOTO = /^[a-f0-9]{64}$/;

const mensaje = (e: unknown) => (e instanceof Error ? e.message : "No se pudo subir la foto.");

export async function subirFotoAction(formData: FormData): Promise<ResultadoFoto> {
  // Una Server Action se puede llamar desde afuera de la página: hay que revisar
  // la sesión acá también, no alcanza con el layout.
  if (!(await isAdminAuthed())) return { ok: false, mensaje: "Tu sesión venció. Volvé a ingresar al panel." };

  const productoId = String(formData.get("productoId") ?? "");
  const foto = formData.get("foto");
  if (!ID_PRODUCTO.test(productoId)) return { ok: false, mensaje: "Elegí un producto." };
  if (!(foto instanceof File) || foto.size === 0) return { ok: false, mensaje: "No llegó ninguna foto." };
  if (foto.size > MAX_BYTES_FOTO) return { ok: false, mensaje: "La foto es demasiado grande (hasta 1 MB)." };

  try {
    const estado = await subirFoto(productoId, new Uint8Array(await foto.arrayBuffer()));
    revalidatePath("/admin/fotos");
    return { ok: true, estado };
  } catch (e) {
    console.error("[admin:fotos]", e);
    return { ok: false, mensaje: mensaje(e) };
  }
}

export async function quitarPendienteAction(productoId: string, id: string): Promise<ResultadoFoto> {
  if (!(await isAdminAuthed())) return { ok: false, mensaje: "Tu sesión venció. Volvé a ingresar al panel." };
  if (!ID_PRODUCTO.test(productoId) || !ID_FOTO.test(id)) return { ok: false, mensaje: "Esa foto no existe." };
  try {
    await quitarFotoPendiente(productoId, id);
    revalidatePath("/admin/fotos");
    return { ok: true, estado: "pendiente" };
  } catch (e) {
    console.error("[admin:fotos]", e);
    return { ok: false, mensaje: mensaje(e) };
  }
}
