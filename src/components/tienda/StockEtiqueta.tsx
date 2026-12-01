import { cantidadTexto, quedanPocas, type Producto } from "@/lib/catalogo";

/**
 * Estado del stock. En las tarjetas (`compacta`) solo se muestra cuando importa
 * —sin stock o últimas unidades—: un "En stock" repetido en cada tarjeta era ruido.
 */
export default function StockEtiqueta({
  producto,
  className = "",
  compacta = false,
}: {
  producto: Pick<Producto, "disponible" | "stock" | "porPeso" | "unidad">;
  className?: string;
  compacta?: boolean;
}) {
  if (!producto.disponible || producto.stock === 0) {
    return compacta ? (
      <span className={`inline-flex w-fit items-center rounded-full bg-red-600 px-2 py-0.5 text-xs font-bold text-white ${className}`}>
        Sin stock
      </span>
    ) : (
      <span className={`text-xs font-semibold text-red-600 ${className}`}>Sin stock</span>
    );
  }
  if (quedanPocas(producto)) {
    return (
      <span
        className={`inline-flex w-fit items-center rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-xs font-bold text-[var(--accent-ink)] ring-1 ring-[var(--accent)]/60 ${className}`}
      >
        ¡Últimas {producto.stock} unidades!
      </span>
    );
  }
  if (compacta) return null;
  return (
    <span className={`text-xs font-medium text-[var(--green-primary)] ${className}`}>
      En stock
      {typeof producto.stock === "number" && producto.porPeso && ` · ${cantidadTexto(producto, producto.stock)}`}
    </span>
  );
}
