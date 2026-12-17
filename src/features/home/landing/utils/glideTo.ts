import type { MouseEvent } from "react";

/**
 * Baja suavemente hasta la sección del enlace (`href="#seccion"`) y deja ahí el
 * foco, para que el teclado siga desde ese punto. Con movimiento reducido llega
 * de una vez.
 */
export function glideTo(e: MouseEvent<HTMLAnchorElement>) {
  const { hash } = e.currentTarget;
  const target = document.getElementById(hash.slice(1));
  if (!target || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.tabIndex = -1;
  target.style.outline = "none";
  target.focus({ preventScroll: true });
  target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  window.history.replaceState(window.history.state, "", hash);
}
