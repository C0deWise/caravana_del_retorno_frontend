"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/** La recarga se atiende una sola vez, al abrir el documento. */
let reloadHandled = false;

/**
 * Maneja el scroll de la parte pública.
 *
 * Las páginas públicas comparten un mismo marco (`app/(publico)/layout.tsx`)
 * que hace scroll dentro de su propio contenedor (`.custom-scrollbar`), no en
 * la ventana. Como ese marco no se vuelve a montar al cambiar de página, el
 * navegador no sabe que debe subir ni bajar a un ancla. Este componente:
 * - Al cambiar de página, vuelve arriba del contenedor.
 * - Si la URL trae ancla (p. ej. `/inicio#quienes-somos`), baja a esa sección,
 *   también cuando el ancla cambia sin cambiar de página.
 * - Al recargar, empieza arriba: quita el ancla que haya quedado en la URL.
 *   Un enlace compartido con ancla sí baja a su sección.
 * No pinta nada: solo se ubica dentro del contenedor para encontrarlo.
 */
export default function PublicScroll() {
  const pathname = usePathname();
  const anchorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const scroller = anchorRef.current?.closest<HTMLElement>(".custom-scrollbar");
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reloadHandled) {
      reloadHandled = true;
      const [navigation] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
      if (navigation?.type === "reload" && window.location.hash) {
        window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
      }
    }

    const goToHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return false;
      document.getElementById(id)?.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
      return true;
    };

    // Página nueva: arriba de inmediato; si hay ancla, se baja cuando la
    // página termina de acomodarse (imágenes, fuentes).
    if (scroller && !window.location.hash) scroller.scrollTop = 0;
    const timer = window.setTimeout(goToHash, 200);
    window.addEventListener("hashchange", goToHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", goToHash);
    };
  }, [pathname]);

  return <span ref={anchorRef} aria-hidden className="hidden" />;
}
