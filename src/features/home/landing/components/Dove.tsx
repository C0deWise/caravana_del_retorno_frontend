"use client";

import { useEffect, useRef } from "react";

type Point = readonly [x: number, y: number];
type Mode = "perch" | "turn" | "fly" | "walk" | "peck" | "away";

/** Un momento del vuelo: hasta dónde va, cuánto dura y qué tanto se arquea. */
interface Step {
  mode: Mode;
  ms: number;
  to?: Point;
  /** Punto que jala la curva del vuelo. */
  bend?: Point;
  /** Salta a este punto antes de empezar (vuelve a entrar por el otro lado). */
  from?: Point;
}

/** Forma de la casa en la que vive: puntos en % del dibujo (ver `casa-*.svg`). */
const PLACES = {
  large: { roof: [0.755, 0.088], floor: [0.555, 0.945] },
  small: { roof: [0.72, 0.037], floor: [0.5, 0.968] },
} as const;

const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

/**
 * Paloma de "Nuestros pilares", un detalle de fondo: descansa en el techo, baja
 * al piso, camina y picotea, sale volando por la izquierda y al rato entra por
 * la derecha para posarse otra vez.
 *
 * Mueve un solo elemento con `transform`, sin re-render, y se detiene cuando la
 * casa no está en pantalla. Con movimiento reducido se queda en el techo. No
 * recibe el cursor ni la ven los lectores de pantalla.
 */
export default function Dove() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dove = ref.current;
    const house = dove?.parentElement;
    if (!dove || !house) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");

    let frame = 0;
    let last = 0;
    let time = 0;
    let index = 0;
    let visible = false;
    let origin: Point = [0, 0];
    let facing = -1;

    /** Guion en px, según el tamaño actual de la casa y de la pantalla. */
    const script = (): Step[] => {
      const w = house.offsetWidth;
      const h = house.offsetHeight;
      const left = house.getBoundingClientRect().left;
      const { roof, floor } = w >= 480 ? PLACES.large : PLACES.small;
      const at = (p: Point): Point => [p[0] * w, p[1] * h];
      const [rx, ry] = at(roof);
      const [fx, fy] = at(floor);
      const pace = w * 0.035;
      const outLeft: Point = [-left - 90, h * 0.2];
      const outRight: Point = [window.innerWidth - left + 90, h * 0.05];
      return [
        { mode: "perch", ms: 3200, from: index === 0 && time === 0 ? [rx, ry] : undefined, to: [rx, ry] },
        { mode: "turn", ms: 1500 },
        { mode: "fly", ms: 2700, to: [fx, fy], bend: [rx - w * 0.2, ry - h * 0.12] },
        { mode: "perch", ms: 700 },
        { mode: "walk", ms: 1500, to: [fx - pace, fy] },
        { mode: "peck", ms: 1700 },
        { mode: "walk", ms: 1300, to: [fx - pace * 1.9, fy] },
        { mode: "peck", ms: 1300 },
        { mode: "perch", ms: 900 },
        { mode: "fly", ms: 4200, to: outLeft, bend: [fx - w * 0.24, fy - h * 0.12] },
        { mode: "away", ms: 4500 },
        { mode: "fly", ms: 4200, from: outRight, to: [rx, ry], bend: [rx + w * 0.2, ry - h * 0.2] },
      ];
    };

    const paint = ([x, y]: Point, tilt = 0) => {
      dove.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${(tilt * facing).toFixed(1)}deg) scaleX(${facing})`;
    };

    let steps = script();
    const start = () => {
      const step = steps[index];
      if (step.from) origin = step.from;
      dove.dataset.mode = step.mode;
      if (step.mode === "turn") facing *= -1;
      else if (step.to && Math.abs(step.to[0] - origin[0]) > 2) facing = step.to[0] > origin[0] ? 1 : -1;
    };

    const tick = (now: number) => {
      const dt = Math.min(250, now - last);
      last = now;
      time += dt;
      const step = steps[index];
      const t = Math.min(1, time / step.ms);
      const to = step.to ?? origin;
      if (step.mode === "fly" && step.bend) {
        const e = ease(t);
        const u = 1 - e;
        const spot = (axis: 0 | 1) => u * u * origin[axis] + 2 * u * e * step.bend![axis] + e * e * to[axis];
        // Sube y baja apenas con cada aleteo; al salir y al posarse, nada.
        const lift = Math.sin(time / 95) * 2.4 * Math.sin(Math.PI * t);
        const climb = 2 * u * (step.bend[1] - origin[1]) + 2 * e * (to[1] - step.bend[1]);
        const reach = Math.abs(2 * u * (step.bend[0] - origin[0]) + 2 * e * (to[0] - step.bend[0])) + 60;
        const tilt = Math.max(-20, Math.min(20, (Math.atan2(climb, reach) * 180) / Math.PI)) * Math.sin(Math.PI * Math.min(1, t * 1.06));
        // Planea al bajar: aletea menos.
        dove.toggleAttribute("data-glide", climb > reach * 0.35 && t < 0.82);
        paint([spot(0), spot(1) + lift], tilt);
      } else if (step.mode === "walk") {
        paint([origin[0] + (to[0] - origin[0]) * t, origin[1] - Math.abs(Math.sin(time / 110)) * 1.5]);
      } else {
        paint(origin);
      }
      if (t >= 1) {
        origin = to;
        index = (index + 1) % steps.length;
        time = 0;
        if (index === 0) steps = script();
        start();
      }
      frame = requestAnimationFrame(tick);
    };

    const run = () => {
      cancelAnimationFrame(frame);
      if (!visible || still.matches) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    /** Al medir de nuevo vuelve al techo: los puntos viejos ya no sirven. */
    const reset = () => {
      index = 0;
      time = 0;
      facing = -1;
      steps = script();
      origin = steps[0].to ?? [0, 0];
      start();
      paint(origin);
      run();
    };

    const size = new ResizeObserver(reset);
    size.observe(house);
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    });
    view.observe(house);
    still.addEventListener("change", reset);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      view.disconnect();
      still.removeEventListener("change", reset);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden data-mode="perch" className="dove pointer-events-none absolute left-0 top-0 z-[2] size-0">
      <style>{`
        .dove [data-part]{transform-box:view-box}
        .dove [data-part="wing"],.dove [data-part="far"]{visibility:hidden;transform-origin:30px 24px}
        .dove[data-mode="fly"] [data-part="wing"],.dove[data-mode="fly"] [data-part="far"]{visibility:visible;animation:dove-flap .17s ease-in-out infinite alternate}
        .dove[data-mode="fly"] [data-part="far"]{animation-delay:-.04s}
        .dove[data-glide] [data-part="wing"],.dove[data-glide] [data-part="far"]{animation-duration:.42s}
        .dove[data-mode="fly"] [data-part="folded"],.dove[data-mode="fly"] [data-part="legs"]{visibility:hidden}
        .dove [data-part="body"]{transform-origin:30px 34px;transition:transform .3s ease-in-out}
        .dove[data-mode="fly"] [data-part="body"]{transform:rotate(8deg)}
        .dove[data-mode="perch"] [data-part="body"]{animation:dove-look 3.2s ease-in-out infinite}
        .dove[data-mode="walk"] [data-part="body"]{animation:dove-nod .35s ease-in-out infinite alternate}
        .dove[data-mode="peck"] [data-part="body"]{animation:dove-peck .62s ease-in-out infinite alternate}
        .dove[data-mode="away"]{visibility:hidden}
        @keyframes dove-flap{from{transform:scaleY(1)}to{transform:scaleY(-.62)}}
        @keyframes dove-look{0%,30%,70%,100%{transform:none}40%,60%{transform:rotate(-5deg)}}
        @keyframes dove-nod{from{transform:translateX(-.8px)}to{transform:translateX(1.4px) rotate(3deg)}}
        @keyframes dove-peck{0%,35%{transform:none}100%{transform:rotate(34deg)}}
        @media (prefers-reduced-motion:reduce){.dove [data-part]{animation:none!important}}
      `}</style>
      <svg
        viewBox="0 0 60 44"
        className="absolute bottom-0 left-0 w-7 -translate-x-1/2 overflow-visible md:w-10"
        fill="#fffdf7"
        stroke="#024059"
        strokeWidth="1.9"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <g data-part="legs" stroke="#b01722" fill="none">
          <path d="M28 33v9.500M34 33v9.500M26 43h5M32 43h5" />
        </g>
        <path data-part="far" fill="#8fc7cb" d="M28 24C28 13 24 4 17 -3C33 2 42 12 40 24Z" />
        <g data-part="body">
          <path d="M1 27L17 23C22 16 31 15 38 14C39 7 43 4 47.500 4.500C51 5 53 8 52.500 11L52 15C51 26 43 35 31 35C23 35 17 32 14 31L3 33L6 30Z" />
          <path stroke="none" fill="#024059" d="M4 28.800Q10 26.600 15 27Q10 28 4 28.800ZM5 31.500Q10 29.600 15 29.500Q10 31 5 31.500ZM41 17Q45 20 49 18Q45 22 41 17Z" />
          <path fill="#f28f38" strokeWidth="1.3" d="M52.500 9.500L59 12.500L52.300 14Z" />
          <circle cx="47.600" cy="9.600" r="1.500" fill="#024059" stroke="none" />
          <path data-part="folded" fill="#fbcf8f" d="M17 25C24 17 35 18 40 23C36 30 26 31 11 30Z" />
          <path data-part="folded" fill="none" strokeWidth="1.300" d="M19 27.500Q27 27.500 34 23M22 24.500Q28 23.500 33 20.800" />
        </g>
        <path data-part="wing" fill="#fffdf7" d="M22 25C19 11 11 2 1 -5C5 -3 33 1 39 25Z" />
      </svg>
    </div>
  );
}
