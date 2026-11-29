"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRightIcon, ArrowDownIcon } from "@heroicons/react/24/solid";
import CroppedLogo, { LOGO_CARAVANA_2028_SOLA } from "@/components/common/CroppedLogo";
import { kalam } from "../config/fonts.config";
import { HERO_COPY } from "../config/landing.config";

/** Colores del confeti: la paleta de la marca. */
const CONFETTI_COLORS = ["#f28f38", "#038c4a", "#ffb900", "#ec1e25", "#024059"];
const CONFETTI_PIECES = 36;

interface Piece {
  id: number;
  x: number;
  y: number;
  rotate: number;
  color: string;
  round: boolean;
}

/** Genera una ráfaga de confeti que sale del logo hacia todos lados. */
function burst(seed: number): Piece[] {
  return Array.from({ length: CONFETTI_PIECES }, (_, i) => {
    const angle = (Math.PI * 2 * i) / CONFETTI_PIECES + Math.random() * 0.4;
    const distance = 140 + Math.random() * 220;
    return {
      id: seed * 100 + i,
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance - 60,
      rotate: Math.random() * 720 - 360,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      round: i % 3 === 0,
    };
  });
}

/**
 * Portada: fondo blanco, el lema con las acciones a la izquierda y el logo
 * "Caravana del Retorno 2028" a la derecha (h1 con texto accesible).
 *
 * Detalles:
 * - Al tocar o hacer clic en el logo, sale una ráfaga de confeti de fiesta.
 * - Entra una sola vez al cargar. Con movimiento reducido no hay confeti
 *   ni animación de entrada.
 * - En celular todo va centrado.
 * - Alto: pantalla completa menos el header y la franja de valores, para que
 *   al 100 % se vea todo (portada + franja) sin desplazarse.
 */
export default function LandingHero() {
  const reduce = useReducedMotion();
  const [pieces, setPieces] = useState<Piece[]>([]);
  const enter = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  const celebrate = () => {
    if (reduce) return;
    const seed = Date.now();
    setPieces(burst(seed));
    window.setTimeout(() => setPieces((current) => (current[0]?.id === seed * 100 ? [] : current)), 1600);
  };

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-bg"
    >
      {/*
        Fondo: collage de Florencia y el Retorno en blanco y negro (recortado
        de Fotos/portada.collage.png), con un velo blanco para que el logo y
        el texto se lean bien.
      */}
      <Image
        src="/fotos/foto-portada-collage-bn.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none object-cover opacity-40"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,rgba(255,255,255,0.55)_0%,rgba(255,255,255,0.7)_45%,rgba(255,255,255,0.88)_100%)]"
      />

      <div className="relative mx-auto grid min-h-[calc(100svh-32px-44px)] max-w-6xl items-center gap-8 px-6 py-10 md:min-h-[calc(100svh-48px-60px)] lg:min-h-[calc(100svh-64px-60px)] xl:min-h-[calc(100svh-72px-60px)] lg:grid-cols-[1fr_1.1fr] lg:gap-14 lg:px-12">
        <motion.h1 {...enter(0)} id="hero-title" className="relative">
          <span className="sr-only">Caravana del Retorno a Florencia 2028</span>
          <button
            type="button"
            onClick={celebrate}
            aria-label="Celebrar"
            className="group relative mx-auto block w-[62%] cursor-pointer rounded-[2rem] transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98] lg:mr-0 lg:w-[82%]"
          >
            {/* El SVG trae fondo blanco sólido: "multiply" lo vuelve transparente sobre el collage. */}
            <CroppedLogo logo={LOGO_CARAVANA_2028_SOLA} className="w-full mix-blend-multiply" />
          </button>

          {/* Confeti: sale del centro del logo. */}
          <span aria-hidden className="pointer-events-none absolute left-1/2 top-1/2">
            <AnimatePresence>
              {pieces.map((p) => (
                <motion.span
                  key={p.id}
                  initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 0.6 }}
                  animate={{ x: p.x, y: p.y + 120, opacity: 0, rotate: p.rotate, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.4, ease: [0.15, 0.6, 0.35, 1] }}
                  className={`absolute block ${p.round ? "size-2.5 rounded-full" : "h-3.5 w-2 rounded-[2px]"}`}
                  style={{ backgroundColor: p.color }}
                />
              ))}
            </AnimatePresence>
          </span>
        </motion.h1>

        <div className="flex flex-col items-center gap-6 text-center lg:order-first lg:items-start lg:text-left">
          <motion.p
            {...enter(0.12)}
            className={`${kalam.className} text-xl font-bold leading-snug text-primary md:text-2xl`}
          >
            {HERO_COPY.motto}
          </motion.p>

          <motion.div {...enter(0.24)} className="flex flex-col items-center gap-5 sm:flex-row sm:gap-8 lg:items-center">
            {/* Acción principal: píldora azul con un círculo naranja que empuja la flecha. */}
            <Link
              href={HERO_COPY.cta.href}
              className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-primary py-1.5 pl-5 pr-1.5 text-base font-bold text-text-inverse transition-colors hover:bg-[#01283a]"
            >
              {HERO_COPY.cta.label}
              <span className="flex size-10 items-center justify-center rounded-full bg-secondary text-primary transition-transform duration-300 group-hover:translate-x-1 group-active:scale-90">
                <ArrowRightIcon className="size-4" aria-hidden />
              </span>
            </Link>
            {/* Acción secundaria: enlace con subrayado que se dibuja. */}
            <Link href="#quienes-somos" className="group inline-flex min-h-10 items-center gap-2 whitespace-nowrap text-base font-bold text-primary">
              <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover:bg-[length:100%_2px]">
                Saber más
              </span>
              <ArrowDownIcon className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
