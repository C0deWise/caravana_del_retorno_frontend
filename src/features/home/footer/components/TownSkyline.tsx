"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

/**
 * Ventanas del pueblo: [x, y, ancho, alto] en el lienzo de `silueta.svg`
 * (2400 × 200), de izquierda a derecha: en ese orden se encienden.
 */
const WINDOWS: readonly (readonly [number, number, number, number])[] = [
  [1030.7, 123.4, 12.6, 15.8], [1072.7, 123.4, 12.6, 15.8], [1072.7, 167.4, 12.6, 15.8], [1129, 100, 14, 26],
  [1257, 100, 14, 26], [1338.7, 128.7, 9.2, 14.8], [1338.7, 169.7, 9.2, 14.8], [1369.4, 128.7, 9.2, 14.8],
  [1400.1, 128.7, 9.2, 14.8], [1400.1, 169.7, 9.2, 14.8], [1441.1, 163, 11.2, 18], [1515.7, 163, 11.2, 18],
  [1606, 166, 12.9, 16.6],
];
/** Rosetón de la iglesia: la última luz. */
const ROSE = { cx: 1200, cy: 130, r: 12 };

/** Recorrido de la chiva por el borde de la loma, hasta la entrada del pueblo. */
const ROUTE = {
  x: [-160, -88.1, -16.3, 55.6, 127.4, 199.3, 271.1, 343, 414.9, 486.7, 558.6, 630.4, 702.3, 774.1, 846],
  y: [78.5, 76.3, 72.5, 69.3, 73.4, 81.3, 85.7, 83.6, 81, 84.7, 94.6, 105.4, 113.8, 120.4, 126.1],
  rotate: [0, -2.6, -5.1, -0.4, 6.9, 7.1, 0.2, -4.4, -0.6, 6.6, 9.9, 7.5, 5.6, 4.8, 4.1],
};
const DRIVE_S = 5.5;
/** Tiempos de cada punto: entra con velocidad y frena al llegar. */
const TIMES = ROUTE.x.map((_, i, all) => 1 - Math.sqrt(1 - i / (all.length - 1)));

/**
 * Borde de arriba del footer: Florencia en silueta, con la iglesia en el centro,
 * del mismo azul del footer: sale de él como si fuera su horizonte. La primera
 * vez que se ve, la chiva llega por la loma y las ventanas se encienden una a una.
 *
 * Es decorativo. Con movimiento reducido aparece ya en el pueblo, con luz.
 */
export default function TownSkyline() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const lit = seen || reduce;
  const last = (values: number[]) => values[values.length - 1];
  const light = (order: number) => ({
    className: `transition-[fill] duration-700 ${lit ? "fill-accent-yellow" : "fill-[#1b5b77]"}`,
    style: { transitionDelay: reduce ? "0s" : `${DRIVE_S * 0.55 + order * 0.2}s` },
  });

  return (
    <div ref={ref} aria-hidden className="relative h-[clamp(6rem,9.4vw,10.5rem)] bg-[linear-gradient(transparent,#fdf5e4_2rem)]">
      <svg viewBox="0 0 2400 200" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full">
        <image href="/home/silueta.svg" width="2400" height="200" />
        {WINDOWS.map(([x, y, width, height], i) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={width} height={height} {...light(i)} />
        ))}
        <circle {...ROSE} {...light(WINDOWS.length)} />
        <motion.g
          initial={false}
          animate={
            reduce
              ? { x: last(ROUTE.x), y: last(ROUTE.y), rotate: last(ROUTE.rotate) }
              : seen
                ? ROUTE
                : { x: ROUTE.x[0], y: ROUTE.y[0], rotate: 0 }
          }
          transition={{ duration: reduce || !seen ? 0 : DRIVE_S, ease: "linear", times: seen && !reduce ? TIMES : undefined }}
        >
          <image href="/home/chiva-silueta.svg" width="150" height="72" />
          {[10, 29, 48, 67, 86].map((x) => (
            <rect key={x} x={x} y="23" width="14" height="14" className="fill-accent-yellow" />
          ))}
        </motion.g>
      </svg>
    </div>
  );
}
