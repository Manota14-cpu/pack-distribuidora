/**
 * Temporada navideña: del 1 de diciembre al 6 de enero (Reyes), hora de
 * Argentina. Durante esos días la web muestra los detalles de Navidad (rojo,
 * nieve, guirnalda, sección "Armá tu mesa de fin de año"); el 7 de enero se
 * apagan solos.
 *
 * Para cambiar las fechas o apagarlo antes, se toca solo esta función.
 */
export function esNavidad(fecha: Date = new Date()): boolean {
  // Fecha en Argentina (UTC-3), así no depende de dónde corre el servidor.
  const ar = new Date(fecha.getTime() - 3 * 60 * 60 * 1000);
  const mes = ar.getUTCMonth(); // 0 = enero, 11 = diciembre
  const dia = ar.getUTCDate();
  return mes === 11 || (mes === 0 && dia <= 6);
}
