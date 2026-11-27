// src/data/pases.ts
// Frases que dependen de la cantidad de pases. Se usan desde el servidor
// (TarjetaInvitado.astro) y desde el script del navegador (?pases=N), así que
// viven en un solo lugar para que el texto no salte al cargar.

/** "pase" o "pases" */
export function etiquetaPases(pases: number): string {
  return pases === 1 ? "pase" : "pases";
}

/** Cuántas personitas se dibujan sobre el número (una por pase, hasta 6 para que entren) */
export function cantidadIconos(pases: number): number {
  return Math.min(Math.max(pases, 1), 6);
}

/** "Hemos reservado para ti" / "Hemos reservado para ustedes" */
export function fraseReserva(pases: number): string {
  return pases === 1 ? "Hemos reservado para ti" : "Hemos reservado para ustedes";
}
