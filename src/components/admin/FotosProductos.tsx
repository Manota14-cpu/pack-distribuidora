"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Clock, ImagePlus, Search, X } from "lucide-react";
import { quitarPendienteAction, subirFotoAction } from "@/app/admin/(protected)/fotos/actions";
import type { FotoPendiente } from "@/lib/fotos-visual-app";

interface ProductoFotos {
  id: string;
  nombre: string;
  categoria: string;
  imagenes: string[];
}

const LADO_MAXIMO = 1280;
const BYTES_MAXIMOS = 950_000;

/** La achica en el navegador como hace Visual App: hasta 1280 px, en WebP (o JPG si el navegador no sabe). */
async function achicar(archivo: File): Promise<Blob> {
  const imagen = await createImageBitmap(archivo).catch(() => {
    throw new Error(`«${archivo.name}» no es una foto que se pueda abrir.`);
  });
  const escala = Math.min(1, LADO_MAXIMO / Math.max(imagen.width, imagen.height));
  const lienzo = document.createElement("canvas");
  lienzo.width = Math.round(imagen.width * escala);
  lienzo.height = Math.round(imagen.height * escala);
  const ctx = lienzo.getContext("2d");
  if (!ctx) throw new Error("El navegador no pudo preparar la foto.");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, lienzo.width, lienzo.height);
  ctx.drawImage(imagen, 0, 0, lienzo.width, lienzo.height);
  imagen.close();

  for (const calidad of [0.82, 0.7, 0.55, 0.4]) {
    const blob = await new Promise<Blob | null>((ok) => lienzo.toBlob(ok, "image/webp", calidad));
    const usable = blob?.type === "image/webp" ? blob : await new Promise<Blob | null>((ok) => lienzo.toBlob(ok, "image/jpeg", calidad));
    if (usable && usable.size <= BYTES_MAXIMOS) return usable;
  }
  throw new Error(`«${archivo.name}» sigue siendo muy pesada después de achicarla.`);
}

export default function FotosProductos({
  productos,
  pendientes,
  maximo,
}: {
  productos: ProductoFotos[];
  pendientes: FotoPendiente[];
  maximo: number;
}) {
  const router = useRouter();
  const [busqueda, setBusqueda] = useState("");
  const [sinFoto, setSinFoto] = useState(false);
  const [subiendo, setSubiendo] = useState<string | null>(null);
  const [avisos, setAvisos] = useState<Record<string, { tono: "ok" | "error"; texto: string }>>({});
  const [, refrescar] = useTransition();

  const esperando = useMemo(() => {
    const m = new Map<string, FotoPendiente[]>();
    for (const p of pendientes) m.set(p.productoId, [...(m.get(p.productoId) ?? []), p]);
    return m;
  }, [pendientes]);

  const lista = useMemo(() => {
    const q = busqueda.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
    return productos.filter(
      (p) =>
        (!sinFoto || p.imagenes.length === 0) &&
        (!q || `${p.nombre} ${p.categoria}`.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().includes(q))
    );
  }, [productos, busqueda, sinFoto]);

  const avisar = (id: string, tono: "ok" | "error", texto: string) => setAvisos((a) => ({ ...a, [id]: { tono, texto } }));

  async function subir(producto: ProductoFotos, archivos: FileList | null) {
    if (!archivos?.length) return;
    const lugar = maximo - producto.imagenes.length - (esperando.get(producto.id)?.length ?? 0);
    const elegidos = [...archivos].slice(0, Math.max(lugar, 0));
    if (elegidos.length === 0) return avisar(producto.id, "error", `Ya tiene ${maximo} fotos.`);

    setSubiendo(producto.id);
    let subidas = 0;
    try {
      for (const archivo of elegidos) {
        const datos = new FormData();
        datos.set("productoId", producto.id);
        datos.set("foto", await achicar(archivo), "foto");
        const r = await subirFotoAction(datos);
        if (!r.ok) throw new Error(r.mensaje);
        subidas++;
      }
      const sobran = archivos.length - elegidos.length;
      avisar(
        producto.id,
        "ok",
        `${subidas === 1 ? "Foto enviada" : `${subidas} fotos enviadas`}. Aparece en la tienda cuando Visual App la tome.` +
          (sobran > 0 ? ` ${sobran} no entraron: el máximo es ${maximo}.` : "")
      );
    } catch (e) {
      avisar(producto.id, "error", (subidas > 0 ? `Se enviaron ${subidas}. ` : "") + (e instanceof Error ? e.message : "No se pudo subir."));
    } finally {
      setSubiendo(null);
      refrescar(() => router.refresh());
    }
  }

  async function quitar(foto: FotoPendiente) {
    const r = await quitarPendienteAction(foto.productoId, foto.id);
    if (!r.ok) avisar(foto.productoId, "error", r.mensaje);
    refrescar(() => router.refresh());
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <label className="relative flex-1 min-w-56">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="search"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar producto…"
            aria-label="Buscar producto"
            className="w-full rounded-full border border-[var(--gray)] bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[var(--green-primary)]"
          />
        </label>
        <label className="flex items-center gap-2 text-sm font-medium">
          <input type="checkbox" checked={sinFoto} onChange={(e) => setSinFoto(e.target.checked)} /> Solo los que no tienen foto
        </label>
        {pendientes.length > 0 && (
          <span className="flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800">
            <Clock size={14} /> {pendientes.length} {pendientes.length === 1 ? "foto espera" : "fotos esperan"} a Visual App
          </span>
        )}
      </div>

      {productos.length === 0 ? (
        <p className="rounded-2xl border border-[var(--gray)] bg-white p-6 text-sm text-[var(--text-muted)]">
          No hay productos en la tienda. En Visual App, marcá «Mostrar en la web» en los que quieras publicar.
        </p>
      ) : lista.length === 0 ? (
        <p className="rounded-2xl border border-[var(--gray)] bg-white p-6 text-sm text-[var(--text-muted)]">Ningún producto coincide.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {lista.map((p) => {
            const enEspera = esperando.get(p.id) ?? [];
            const lleno = p.imagenes.length + enEspera.length >= maximo;
            const aviso = avisos[p.id];
            return (
              <li key={p.id} className="rounded-2xl border border-[var(--gray)] bg-white p-4 flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold truncate">{p.nombre}</p>
                    <p className="text-xs text-[var(--text-muted)]">
                      {p.categoria} · {p.imagenes.length} {p.imagenes.length === 1 ? "foto" : "fotos"}
                      {enEspera.length > 0 && ` + ${enEspera.length} en espera`}
                    </p>
                  </div>
                  <label
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                      lleno || subiendo !== null
                        ? "cursor-not-allowed bg-[var(--gray-light)] text-[var(--text-muted)]"
                        : "cursor-pointer bg-[var(--green-primary)] text-white hover:opacity-90"
                    }`}
                  >
                    <ImagePlus size={16} /> {subiendo === p.id ? "Subiendo…" : "Agregar fotos"}
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      className="sr-only"
                      disabled={lleno || subiendo !== null}
                      onChange={(e) => {
                        void subir(p, e.target.files);
                        e.target.value = "";
                      }}
                    />
                  </label>
                </div>

                {(p.imagenes.length > 0 || enEspera.length > 0) && (
                  <div className="flex flex-wrap gap-2">
                    {p.imagenes.map((url, i) => (
                      // eslint-disable-next-line @next/next/no-img-element -- miniaturas que sirve Visual App
                      <img
                        key={url}
                        src={url}
                        alt={i === 0 ? `${p.nombre} (principal)` : p.nombre}
                        className="h-16 w-16 rounded-lg border border-[var(--gray)] object-cover"
                        loading="lazy"
                      />
                    ))}
                    {enEspera.map((f) => (
                      <span
                        key={f.id}
                        className="relative flex h-16 w-16 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-amber-300 bg-amber-50 text-[10px] font-semibold text-amber-800"
                        title="Espera que Visual App la tome"
                      >
                        <Clock size={14} /> En espera
                        <button
                          type="button"
                          onClick={() => void quitar(f)}
                          className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[var(--text-muted)] shadow hover:text-red-600"
                          aria-label="Cancelar esta foto"
                        >
                          <X size={12} />
                        </button>
                      </span>
                    ))}
                  </div>
                )}

                {aviso && (
                  <p role={aviso.tono === "error" ? "alert" : "status"} className={`text-xs ${aviso.tono === "error" ? "text-red-600" : "text-[var(--text-muted)]"}`}>
                    {aviso.texto}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
