"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { PauseIcon, PlayIcon } from "@heroicons/react/24/solid";

/** La ida, arriba, mira a la derecha; la vuelta, abajo, es el mismo desfile mirando a la izquierda. */
const ROWS = ["desfile", "desfile-vuelta"] as const;
/** Cada fila lleva el dibujo dos veces, para que la cinta no tenga fin. */
const COPIES = [0, 1];

/** Lo que tarda el desfile completo en dar la vuelta, en segundos. */
const LOOP_S = 60;
/** Cuánto avanza la cinta por cada píxel de scroll. */
const SCROLL_PUSH = 0.6;

/**
 * El desfile del Retorno: una sola cinta que dobla en la orilla. Arriba marcha
 * hacia la derecha; lo que sale por ahí baja y se devuelve hacia la izquierda.
 *
 * Marcha sola mientras está en pantalla, y el scroll la empuja. Se puede pausar
 * con el botón; con movimiento reducido queda quieta y se recorre con el dedo.
 * Los dibujos son decorativos: el texto de la parada ya los cuenta.
 */
export default function ParadeBelt() {
  const beltRef = useRef<HTMLDivElement>(null);
  /** Distancia recorrida, en px: se conserva al pausar y reanudar. */
  const travelRef = useRef(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const belt = beltRef.current;
    if (!belt) return;
    const rows = Array.from(belt.querySelectorAll<HTMLElement>("[data-row-belt]"));
    const scroller: HTMLElement | Window = belt.closest<HTMLElement>(".custom-scrollbar") ?? window;
    const scrolled = () => (scroller instanceof Window ? scroller.scrollY : scroller.scrollTop);
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let frame = 0;
    let last = 0;
    let push = 0;
    let lastScroll = scrolled();
    let visible = false;

    const place = () => {
      const strip = rows[0].offsetWidth / COPIES.length;
      if (!strip) return 0;
      const shift = (row: HTMLElement, from: number) => {
        row.style.transform = `translate3d(${(-(((from % strip) + strip) % strip)).toFixed(1)}px, 0, 0)`;
      };
      const [going, returning] = rows;
      shift(going, -travelRef.current);
      // El dibujo de vuelta está en espejo: su orilla derecha sigue justo donde termina la ida.
      shift(returning, travelRef.current - belt.clientWidth * 2);
      return strip;
    };

    const tick = (now: number) => {
      const dt = Math.min(64, now - (last || now));
      last = now;
      // El empujón del scroll se reparte en varios cuadros, para que no dé saltos.
      const step = push * (1 - Math.exp(-dt / 130));
      push -= step;
      const strip = place();
      travelRef.current += step + (paused ? 0 : (strip / LOOP_S) * (dt / 1000));
      frame = visible && (!paused || Math.abs(push) > 0.5) ? requestAnimationFrame(tick) : 0;
    };

    const start = () => {
      if (frame || !visible || motionQuery.matches) return;
      last = 0;
      frame = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const now = scrolled();
      if (visible) push += (now - lastScroll) * SCROLL_PUSH;
      lastScroll = now;
      start();
    };

    const onMotionChange = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      push = 0;
      start();
    };

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    visibility.observe(belt);
    const sizes = new ResizeObserver(() => place());
    sizes.observe(belt);
    scroller.addEventListener("scroll", onScroll, { passive: true });
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      sizes.disconnect();
      scroller.removeEventListener("scroll", onScroll);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, [paused]);

  return (
    <div className="relative mt-5 lg:mt-4">
      <div ref={beltRef} aria-hidden>
        {ROWS.map((row) => (
          <div key={row} className="motion-reduce:overflow-x-auto">
            <div data-row-belt className="flex w-max will-change-transform">
              {COPIES.map((copy) => (
                <Image
                  key={copy}
                  src={`/home/viaje/${row}.svg`}
                  alt=""
                  width={6930}
                  height={414}
                  unoptimized
                  className="h-36 w-auto max-w-none md:h-44 lg:h-[13vw]"
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Reanudar el desfile" : "Pausar el desfile"}
        className="absolute right-4 top-0 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-primary text-text-inverse transition-transform hover:scale-105 focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:hidden lg:right-10"
      >
        {paused ? <PlayIcon className="size-5" /> : <PauseIcon className="size-5" />}
      </button>
    </div>
  );
}
