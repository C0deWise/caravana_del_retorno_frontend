"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { animate, motion, useMotionValue, useReducedMotion, useTransform, type AnimationPlaybackControls } from "framer-motion";
import { ArrowPathIcon } from "@heroicons/react/24/solid";
import { kalam, montserrat, youngSerif } from "../config/fonts.config";
import { PAPER, PERFORATED } from "../config/print.config";
import RoadSign from "./journey/RoadSign";
import { ABOUT_COPY, FIRST_RETURN_YEAR, NEXT_RETURN_YEAR, POSTCARD_COPY } from "../config/landing.config";

/** Foto del frente (de referencia). */
const PHOTO = "/fotos/foto-retorno-09.jpeg";

/** Duración de la vuelta completa y descanso en la foto entre vueltas. */
const TURN_S = 2.6;
const REST_MS = 3800;

/** Cada cara ocupa la misma celda y se oculta cuando queda de espaldas. */
const FACE = "col-start-1 row-start-1 overflow-hidden rounded-[3px]";
const HIDDEN_BACK: CSSProperties = { backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" };

/** Grosor del cartón, en px: las caras se separan y el canto llena el espacio. */
const THICKNESS = 5;

/** Canto: las capas del cartón vistas de lado. */
const EDGE: CSSProperties = {
  width: THICKNESS,
  backgroundImage: "linear-gradient(90deg,#f6ead0 0 25%,#d3bf95 25% 45%,#efe0c0 45% 65%,#c9b384 65% 80%,#f6ead0 80%)",
};

/**
 * Postal de Florencia: adelante la foto del pueblo y atrás el texto del equipo,
 * escrito como una carta a los florencianos que viven lejos.
 *
 * - Con cursor: gira 360° y descansa en la foto, hasta que el cursor pasa por
 *   encima; entonces para en el texto y ya no vuelve a girar sola.
 * - Táctil: entra girando y se detiene en el texto.
 * - Un clic, un toque o el botón (también con teclado) la voltean.
 * - Con movimiento reducido aparece en el texto y se voltea sin animación.
 */
export default function Postcard() {
  const angle = useMotionValue(0);
  const [onText, setOnText] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const motionRef = useRef<AnimationPlaybackControls | null>(null);
  const timer = useRef<number | undefined>(undefined);
  /** La persona ya la tocó: deja de girar sola. */
  const taken = useRef(false);
  const reduce = useReducedMotion();
  /** Sombra de las caras: crece a medida que la postal queda de canto. */
  const shade = useTransform(angle, (a) => Math.abs(Math.sin((a * Math.PI) / 180)) * 0.45);

  const halt = () => {
    window.clearTimeout(timer.current);
    motionRef.current?.stop();
  };

  /** Lleva la postal a una cara por el camino más corto hacia adelante. */
  const show = (text: boolean) => {
    halt();
    taken.current = true;
    setOnText(text);
    const base = text ? 180 : 0;
    const turns = (angle.get() - base) / 360;
    // Si se acaba de pasar de esa cara, se devuelve en vez de dar otra vuelta.
    const target = (turns - Math.floor(turns) < 0.2 ? Math.floor(turns) : Math.ceil(turns)) * 360 + base;
    if (reduce) {
      angle.set(target);
      return;
    }
    const distance = Math.abs(target - angle.get());
    motionRef.current = animate(angle, target, { duration: 0.45 + distance / 300, ease: [0.3, 0, 0.15, 1] });
  };

  useEffect(() => {
    if (!stage.current) return;
    const turn = () => {
      motionRef.current = animate(angle, Math.round(angle.get() / 360) * 360 + 360, {
        duration: TURN_S,
        ease: [0.45, 0, 0.2, 1],
        onComplete: () => {
          timer.current = window.setTimeout(turn, REST_MS);
        },
      });
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (taken.current) return;
        window.clearTimeout(timer.current);
        if (!entry.isIntersecting) return;
        if (reduce || window.matchMedia("(hover: none)").matches) {
          taken.current = true;
          setOnText(true);
          if (reduce) angle.set(180);
          else motionRef.current = animate(angle, 540, { duration: TURN_S, delay: 0.4, ease: [0.45, 0, 0.2, 1] });
          return;
        }
        timer.current = window.setTimeout(turn, 700);
      },
      { threshold: 0.5 },
    );
    observer.observe(stage.current);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer.current);
      motionRef.current?.stop();
    };
  }, [angle, reduce]);

  return (
    <div>
      {/* El cursor se escucha en este marco quieto, no en la postal que gira. */}
      <div
        ref={stage}
        onPointerEnter={(e) => e.pointerType === "mouse" && show(true)}
        onClick={() => {
          if (!window.getSelection()?.toString()) show(!onText);
        }}
        className="cursor-pointer [perspective:2200px]"
      >
        <motion.div
          style={{ rotateY: angle, transformStyle: "preserve-3d" }}
          className="relative grid min-h-[min(30rem,125vw)] md:min-h-0 md:aspect-[3/2] lg:aspect-auto lg:h-[clamp(25rem,64svh,38rem)]"
        >
          {/* Canto izquierdo y derecho, y el alma del cartón entre las dos caras. */}
          <span aria-hidden className="absolute inset-0 rounded-[3px] bg-[#e2d0a8]" />
          <span
            aria-hidden
            className="absolute inset-y-[2px] left-0"
            style={{ ...EDGE, transform: `translateX(-${THICKNESS / 2}px) rotateY(90deg)` }}
          />
          <span
            aria-hidden
            className="absolute inset-y-[2px] right-0"
            style={{ ...EDGE, transform: `translateX(${THICKNESS / 2}px) rotateY(90deg)` }}
          />

          {/* Frente: la foto, con el borde de papel sin imprimir. */}
          <div
            className={`${FACE} relative p-2 md:p-3`}
            style={{ ...PAPER, ...HIDDEN_BACK, transform: `translateZ(${THICKNESS / 2}px)` }}
          >
            <div className="relative h-full overflow-hidden">
              <Image
                src={PHOTO}
                alt={POSTCARD_COPY.photoAlt}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                draggable={false}
                className="object-cover"
              />
            </div>
            {/* El nombre del pueblo va en un letrero, como en las carrozas. */}
            <RoadSign tone="yellow" className="absolute! bottom-6 left-5 text-[clamp(1.5rem,3.2vw,2.9rem)]! md:bottom-9 md:left-8">
              {POSTCARD_COPY.front}
            </RoadSign>
            <motion.span aria-hidden className="absolute inset-0 bg-[#01141d]" style={{ opacity: shade }} />
          </div>

          {/* Reverso: la carta, la estampilla de los 60 años y la dirección. */}
          <div
            className={`${FACE} flex flex-col-reverse justify-end relative gap-4 p-5 text-[#01222f] md:grid md:grid-cols-[minmax(0,1.75fr)_auto_minmax(0,1fr)] md:gap-0 md:p-7`}
            style={{ ...PAPER, ...HIDDEN_BACK, transform: `rotateY(180deg) translateZ(${THICKNESS / 2}px)` }}
          >
            <div className="space-y-3 text-[0.95rem] leading-relaxed md:self-center md:pr-5 md:text-base xl:text-[1.08rem] xl:leading-[1.6]">
              {ABOUT_COPY.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {/* Línea central impresa, como en las postales de imprenta. */}
            <div
              aria-hidden
              className={`${montserrat.className} hidden items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-primary/70 [writing-mode:vertical-rl] before:w-px before:flex-1 before:bg-primary/35 after:w-px after:flex-1 after:bg-primary/35 md:flex`}
            >
              {POSTCARD_COPY.imprint}
            </div>
            <div className="flex items-end justify-between gap-4 md:flex-col md:items-stretch md:pl-5">
              <div className="relative order-2 w-fit md:order-none md:self-end">
                <div
                  className="h-[84px] w-[72px] bg-[repeating-conic-gradient(var(--color-secondary)_0_9deg,var(--color-accent-yellow)_9deg_18deg)] p-1.5 md:h-[120px] md:w-[96px]"
                  style={PERFORATED}
                >
                  <p className="flex h-full flex-col items-center justify-center text-center">
                    <span className={`${youngSerif.className} text-3xl lining-nums leading-none md:text-5xl`}>
                      {NEXT_RETURN_YEAR - FIRST_RETURN_YEAR}
                    </span>
                    <span className="text-sm font-bold leading-tight">{POSTCARD_COPY.stampUnit}</span>
                    <span className="mt-1 hidden text-xs font-semibold md:block">
                      {FIRST_RETURN_YEAR}–{NEXT_RETURN_YEAR}
                    </span>
                  </p>
                </div>
                <Postmark />
              </div>
              <p className={`${kalam.className} order-1 text-lg leading-snug text-primary md:order-none md:text-xl`}>
                {POSTCARD_COPY.address.map((lineText) => (
                  <span key={lineText} className="block border-b border-primary/35 pb-0.5 pt-1.5 md:pt-3">
                    {lineText}
                  </span>
                ))}
                {/* Renglón libre, como el de la ciudad. */}
                <span aria-hidden className="hidden h-10 border-b border-primary/35 md:block" />
              </p>
            </div>
            <motion.span aria-hidden className="pointer-events-none absolute inset-0 bg-[#01141d]" style={{ opacity: shade }} />
          </div>
        </motion.div>
      </div>

      <button
        type="button"
        onClick={() => show(!onText)}
        className="mx-auto mt-3 flex min-h-11 cursor-pointer items-center gap-2 rounded-sm px-3 font-semibold text-text-inverse underline decoration-secondary decoration-2 underline-offset-[6px] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-text-inverse"
      >
        <ArrowPathIcon className="size-4" aria-hidden />
        {onText ? POSTCARD_COPY.seePhoto : POSTCARD_COPY.readLetter}
      </button>
    </div>
  );
}

/** Matasellos redondo con el nombre del pueblo, encima de la estampilla. */
function Postmark() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 200 110"
      className="absolute -left-28 -top-2 hidden w-40 -rotate-12 text-primary/75 md:block"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="55" cy="55" r="50" />
      <circle cx="55" cy="55" r="32" />
      <path d="M110 35q11-8 22 0t22 0t22 0M110 55q11-8 22 0t22 0t22 0M110 75q11-8 22 0t22 0t22 0" />
      <path id="postmark-arc" d="M55 55m-37 0a37 37 0 1 1 74 0a37 37 0 1 1 -74 0" stroke="none" />
      <text className={montserrat.className} fill="currentColor" stroke="none" fontSize="13" fontWeight="700">
        <textPath href="#postmark-arc" textLength="225">
          {POSTCARD_COPY.postmark}
        </textPath>
      </text>
    </svg>
  );
}
