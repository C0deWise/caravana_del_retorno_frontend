"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { PauseIcon, PlayIcon } from "@heroicons/react/24/solid";
import { montserrat } from "../config/fonts.config";
import { TICKER_LABELS } from "../config/landing.config";

/** Color de la estrella separadora, rota por la paleta de la marca. */
const STAR_COLORS = ["text-secondary", "text-accent-green", "text-accent-yellow", "text-accent-red"];

/** Banda con el texto en bucle. Se reutiliza en su lugar y anclada. */
function Band({ paused, onToggle, hidden = false }: { paused: boolean; onToggle: () => void; hidden?: boolean }) {
  return (
    <div className={`relative overflow-hidden bg-primary py-3 md:py-4 ${hidden ? "invisible" : ""}`} aria-hidden={hidden}>
      <div
        className={`flex w-max motion-safe:animate-[ticker_32s_linear_infinite] motion-reduce:flex-wrap ${
          paused ? "[animation-play-state:paused]" : ""
        }`}
      >
        {[false, true].map((duplicate) => (
          <div
            key={duplicate ? "duplicate" : "original"}
            aria-hidden={duplicate}
            className="flex shrink-0 gap-5 pr-5"
          >
            {TICKER_LABELS.map((title, i) => (
              <p
                key={title}
                className={`${montserrat.className} flex items-center gap-5 whitespace-nowrap text-sm font-bold uppercase text-text-inverse md:text-base`}
              >
                {title}
                <span aria-hidden className={STAR_COLORS[i % STAR_COLORS.length]}>✦</span>
              </p>
            ))}
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={onToggle}
        tabIndex={hidden ? -1 : 0}
        aria-pressed={paused}
        aria-label={paused ? "Reanudar la franja de valores" : "Pausar la franja de valores"}
        className="absolute left-2 top-1/2 flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-text-inverse text-primary shadow-lg transition-transform hover:scale-105 active:scale-95 motion-reduce:hidden"
      >
        {paused ? <PlayIcon className="size-4" /> : <PauseIcon className="size-4" />}
      </button>
    </div>
  );
}

/**
 * Franja de valores en movimiento (TICKER_LABELS), en cadena continua: el
 * texto va duplicado y cada copia termina con el mismo espacio que hay entre
 * palabras, así el bucle no deja huecos.
 *
 * No se ve en la portada: entra desde abajo al llegar a "¿Quiénes somos?" y
 * queda anclada en la parte inferior de la pantalla hasta el final del footer.
 * Se ubica sobre el ancho del contenedor de scroll del layout, y al final de
 * ese contenedor se agrega un espacio de su alto para no tapar el footer.
 */
export default function ValuesTicker() {
  const [paused, setPaused] = useState(false);
  const [area, setArea] = useState<{ left: number; width: number; scroller: HTMLElement | null } | null>(null);
  const [pastHero, setPastHero] = useState(false);
  const anchorRef = useRef<HTMLSpanElement>(null);

  // Aparece cuando la portada ya salió de la mitad inferior de la pantalla.
  useEffect(() => {
    const hero = document.getElementById("inicio");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting), {
      root: hero.closest(".custom-scrollbar"),
      rootMargin: "-50% 0px 0px 0px",
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const anchor = anchorRef.current;
    if (!anchor) return;
    // Contenedor que hace scroll en el layout (o la ventana si no existe).
    const scroller = anchor.closest<HTMLElement>(".custom-scrollbar");
    let frame = 0;
    const measure = () => {
      frame = 0;
      setArea(
        scroller
          ? { left: scroller.getBoundingClientRect().left, width: scroller.clientWidth, scroller }
          : { left: 0, width: document.documentElement.clientWidth, scroller: null },
      );
    };
    const onResize = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    // Se vuelve a medir cada vez que cambia el tamaño del contenedor: al
    // montar, el layout puede no tener ancho todavía (medía 0 y la franja
    // quedaba invisible).
    const observer = new ResizeObserver(onResize);
    observer.observe(scroller ?? document.documentElement);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const toggle = () => setPaused((p) => !p);

  return (
    <>
      <span ref={anchorRef} aria-hidden className="block" />
      {/* Keyframes locales: evita tocar globals.css. Desplaza la mitad (contenido duplicado). */}
      <style>{"@keyframes ticker{from{transform:translateX(0)}to{transform:translateX(-50%)}}"}</style>
      {area && (
        <section
          aria-label="Nuestros valores"
          className={`fixed bottom-0 z-30 shadow-[0_-8px_24px_rgba(2,64,89,0.25)] transition-[translate,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            pastHero ? "" : "invisible translate-y-full"
          }`}
          style={{ left: area.left, width: area.width }}
        >
          <Band paused={paused} onToggle={toggle} />
        </section>
      )}
      {/* Espacio al final del contenedor de scroll (después del footer). */}
      {area?.scroller && createPortal(<div aria-hidden className="h-11 shrink-0 md:h-[60px]" />, area.scroller)}
    </>
  );
}
