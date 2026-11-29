/**
 * Secciones de color a lo ancho de la pantalla, unidas con bordes en ola
 * "derretidos" (ver `MeltedEdge`).
 *
 * Cada sección de color pinta su borde encima de ella, dentro del espacio
 * inferior de la sección anterior; por eso la de arriba deja ese espacio
 * libre para que la ola no tape su contenido.
 */

/** Sección que lleva el borde derretido arriba. */
export const CURVED_TOP = "relative";

/** Espacio inferior de una sección sobre la que entra la siguiente. */
export const UNDER_CURVE = "pb-20 md:pb-28";

/** Espacio superior de las secciones de color (más compacto para que quepan en pantalla). */
export const SECTION_TOP = "pt-10 md:pt-12";
