import Link from "next/link";
import { ArrowLeft, KeyRound, TriangleAlert } from "lucide-react";
import FotosProductos from "@/components/admin/FotosProductos";
import { catalogoAlDia, claveWeb, fotosPendientes, MAX_FOTOS_POR_PRODUCTO, type FotoPendiente } from "@/lib/fotos-visual-app";
import type { Producto } from "@/lib/catalogo";

export const dynamic = "force-dynamic";

/**
 * Cargar fotos a los productos. Los productos se manejan en Visual App: la foto
 * queda esperando ahí hasta que el programa la toma, la suma al producto y la
 * publica en la tienda.
 */
export default async function FotosPage() {
  const conClave = claveWeb() !== null;
  let productos: Producto[] = [];
  let pendientes: FotoPendiente[] = [];
  let problema: string | null = null;
  if (conClave) {
    try {
      [productos, pendientes] = await Promise.all([catalogoAlDia(), fotosPendientes()]);
    } catch (e) {
      console.error("[admin:fotos]", e);
      problema = e instanceof Error ? e.message : "No se pudo hablar con Visual App.";
    }
  }

  return (
    <main className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <Link
          href="/admin"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--gray)] bg-white text-[var(--text-muted)] transition-colors hover:text-[var(--green-primary)]"
          aria-label="Volver al panel"
        >
          <ArrowLeft size={16} />
        </Link>
        <div>
          <h1 className="font-display text-xl font-bold">Fotos de los productos</h1>
          <p className="text-sm text-[var(--text-muted)]">
            La foto pasa a Visual App y aparece en la tienda unos minutos después, con el programa abierto en el local.
            Hasta {MAX_FOTOS_POR_PRODUCTO} por producto.
          </p>
        </div>
      </div>

      {!conClave ? (
        <div className="rounded-2xl border border-[var(--gray)] bg-white p-6 flex flex-col gap-3 text-sm">
          <p className="flex items-center gap-2 font-semibold">
            <KeyRound size={18} className="text-[var(--green-primary)]" /> Falta conectar la web con Visual App
          </p>
          <ol className="list-decimal pl-5 flex flex-col gap-1 text-[var(--text-muted)]">
            <li>
              En Visual App: <strong>Configuración → Tienda web → Cargar fotos desde tu página → Crear clave</strong>.
            </li>
            <li>
              Copiá la clave (empieza con <code>vaw_</code>) y cargala en el hosting de la web como variable de entorno{" "}
              <code>VISUAL_APP_CLAVE_WEB</code>.
            </li>
            <li>Volvé a publicar la web y entrá de nuevo a esta pantalla.</li>
          </ol>
        </div>
      ) : problema ? (
        <p role="alert" className="flex items-start gap-2 rounded-2xl bg-red-50 px-5 py-4 text-sm font-medium text-red-700">
          <TriangleAlert size={16} className="mt-0.5 shrink-0" /> {problema}
        </p>
      ) : (
        <FotosProductos
          productos={productos.map((p) => ({ id: p.id, nombre: p.nombre, categoria: p.categoria, imagenes: p.imagenes }))}
          pendientes={pendientes}
          maximo={MAX_FOTOS_POR_PRODUCTO}
        />
      )}
    </main>
  );
}
