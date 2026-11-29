"use client";

import { useRef, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useSpring, type MotionValue } from "framer-motion";
import { ArrowRightIcon } from "@heroicons/react/24/solid";
import { kalam } from "../config/fonts.config";
import { CURVED_TOP, SECTION_TOP, UNDER_CURVE } from "../config/sections.config";
import WaveEdge from "./WaveEdge";

/** Fotos del muro (reales, de `public/fotos`). */
const WALL_PHOTOS = [2, 4, 7, 1, 9, 6, 8].map((n) => `/fotos/foto-retorno-${String(n).padStart(2, "0")}.jpeg`);

/** Inclinación suave por celda: da el aire de fotos sobre una mesa sin desordenar la cuadrícula. */
const TILT = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "rotate-1", "-rotate-2", "rotate-2", "rotate-1"];

/** Qué tanto se acercan las fotos al cursor (y hasta dónde llega el efecto). */
const PULL = 0.22;
const MAX_SHIFT = 26;
const REACH = 380;

/**
 * Una celda del muro que se acerca al cursor: cuanto más cerca está el
 * puntero, más se desplaza hacia él (las fotos "acorralan" al cursor).
 * Al salir el puntero, vuelve a su lugar con un resorte suave.
 */
function Magnetic({
  pointerX,
  pointerY,
  inside,
  className,
  children,
}: {
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  inside: MotionValue<number>;
  className: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const x = useSpring(0, { stiffness: 140, damping: 16 });
  const y = useSpring(0, { stiffness: 140, damping: 16 });

  const follow = () => {
    const el = ref.current;
    if (!el || !inside.get()) {
      x.set(0);
      y.set(0);
      return;
    }
    const rect = el.getBoundingClientRect();
    const dx = pointerX.get() - (rect.left + rect.width / 2);
    const dy = pointerY.get() - (rect.top + rect.height / 2);
    const near = Math.max(0, 1 - Math.hypot(dx, dy) / REACH);
    const clamp = (v: number) => Math.max(-MAX_SHIFT, Math.min(MAX_SHIFT, v));
    x.set(clamp(dx * PULL * near));
    y.set(clamp(dy * PULL * near));
  };
  useMotionValueEvent(pointerX, "change", follow);
  useMotionValueEvent(pointerY, "change", follow);
  useMotionValueEvent(inside, "change", follow);

  return (
    <motion.li ref={ref} style={{ x, y }} className={className}>
      {children}
    </motion.li>
  );
}

/**
 * Muro de fotos del Retorno: cuadrícula compacta de fotos reales levemente
 * inclinadas sobre fondo blanco, y una tarjeta que lleva a todas las fotos
 * (página Patrimonio). Al mover el cursor por el muro, las fotos se acercan a
 * él y se enderezan al pasar encima. Con movimiento reducido quedan quietas.
 */
export default function PhotoWall() {
  const reduce = useReducedMotion();
  // Posición del puntero (coordenadas de pantalla) y si está sobre el muro (1/0).
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const inside = useMotionValue(0);

  const cell = (i: number) =>
    `relative transition-[rotate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:z-10 hover:rotate-0 ${TILT[i % TILT.length]}`;

  return (
    <section aria-labelledby="fotos-title" className={`${CURVED_TOP} bg-bg px-4 ${SECTION_TOP} md:px-8 ${UNDER_CURVE}`}>
      <WaveEdge className="text-bg" />
      <div className="relative mx-auto max-w-3xl">
        <h2 id="fotos-title" className={`${kalam.className} mb-6 text-center text-3xl font-bold text-primary md:text-4xl`}>
          Así se vive el Retorno
        </h2>
        <ul
          className="grid grid-cols-3 gap-3 md:grid-cols-4 md:gap-4"
          onPointerMove={(e) => {
            if (reduce || e.pointerType !== "mouse") return;
            pointerX.set(e.clientX);
            pointerY.set(e.clientY);
            inside.set(1);
          }}
          onPointerLeave={() => inside.set(0)}
        >
          {WALL_PHOTOS.map((src, i) => (
            <Magnetic key={src} pointerX={pointerX} pointerY={pointerY} inside={inside} className={cell(i)}>
              <div className="group relative aspect-[4/5] overflow-hidden rounded-xl shadow-[0_10px_22px_rgba(2,64,89,0.25)]">
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 170px, 30vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
            </Magnetic>
          ))}
          <Magnetic pointerX={pointerX} pointerY={pointerY} inside={inside} className={cell(WALL_PHOTOS.length)}>
            <Link
              href="/historia"
              className="group flex aspect-[4/5] flex-col items-center justify-center gap-3 rounded-xl bg-[#fff8ea] p-4 text-center shadow-[0_10px_22px_rgba(2,64,89,0.25)]"
            >
              <span className={`${kalam.className} text-lg font-bold leading-tight text-primary`}>Ver todas las fotos</span>
              <span className="flex size-10 items-center justify-center rounded-full bg-primary text-text-inverse transition-transform group-hover:translate-x-1">
                <ArrowRightIcon className="size-4" aria-hidden />
              </span>
            </Link>
          </Magnetic>
        </ul>
      </div>
    </section>
  );
}
