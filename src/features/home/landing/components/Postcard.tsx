"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { animate, motion, useMotionValue, useReducedMotion, useTransform, type AnimationPlaybackControls } from "framer-motion";
import { ArrowPathIcon } from "@heroicons/react/24/solid";
import { handwriting, montserrat, postcardScript, youngSerif } from "../config/fonts.config";
import { CARD, PERFORATED } from "../config/print.config";
import { ABOUT_COPY, FIRST_RETURN_YEAR, NEXT_RETURN_YEAR, POSTCARD_COPY } from "../config/landing.config";

/** Foto del frente y de la estampilla (de referencia). */
const PHOTO = "/fotos/foto-retorno-17.jpeg";
const STAMP_PHOTO = "/fotos/foto-retorno-11.jpeg";
/** La foto ya trae el color de su época: solo se aviva un poco, como impresa. */
const PRINTED = "object-cover object-[30%_center] [filter:contrast(1.04)_saturate(1.12)_brightness(1.08)]";
/** Tinta de bolígrafo. */
const PEN = `${handwriting.className} text-[#17386b] [font-variant-ligatures:none]`;

/** Duración de la vuelta completa y descanso en la foto entre vueltas. */
const TURN_S = 2.6;
const REST_MS = 3800;

/** Cada cara ocupa la misma celda y se oculta cuando queda de espaldas. */
const FACE = "col-start-1 row-start-1 overflow-hidden rounded-[4px]";
const HIDDEN_BACK: CSSProperties = { backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" };

/** Grosor de la cartulina, en px: las caras se separan y el canto llena el espacio. */
const THICKNESS = 2;
const EDGE: CSSProperties = { width: THICKNESS, backgroundColor: "#e2d0a8" };

/**
 * Postal de Florencia, como una de verdad: adelante la foto del pueblo con su
 * nombre impreso en letra de postal, y atrás el texto del equipo, escrito a mano
 * para los florencianos que viven lejos, con estampilla y matasellos.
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
  /** Brillo del papel: corre por la foto a medida que la postal gira. */
  const gloss = useTransform(angle, (a) => `${(Math.sin((a * Math.PI) / 180) * 70).toFixed(1)}%`);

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
          className="relative grid min-h-[min(30rem,125vw)] md:min-h-auto md:aspect-[3/2] lg:aspect-auto lg:min-h-[clamp(25rem,64svh,38rem)]"
        >
          {/* Canto izquierdo y derecho, y el alma de la cartulina entre las dos caras. */}
          <span aria-hidden className="absolute inset-0 rounded-[4px] bg-[#e2d0a8]" />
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

          {/* Frente: la foto, con el borde de cartulina sin imprimir. */}
          <div
            className={`${FACE} relative p-2.5 md:p-3.5`}
            style={{ ...CARD, ...HIDDEN_BACK, transform: `translateZ(${THICKNESS / 2}px)` }}
          >
            <div className="relative h-full overflow-hidden">
              <Image
                src={PHOTO}
                alt={POSTCARD_COPY.photoAlt}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                draggable={false}
                className={PRINTED}
              />
              {/* Tinta que se oscurece hacia las orillas. */}
              <span aria-hidden className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_40%,transparent_55%,rgba(40,22,8,0.3))]" />
              {/* El nombre del pueblo, impreso sobre el cielo y los cerros, sin tapar a la gente. */}
              <p
                className={`${postcardScript.className} absolute left-[4%] top-[6%] origin-top-left -rotate-2 whitespace-nowrap text-[clamp(2.25rem,10.5vw,4.25rem)] leading-none text-[#fff6df] [text-shadow:0.035em_0.035em_0_#7c1d12,0_0_0.35em_rgba(20,10,0,0.6)] lg:text-[clamp(3rem,4.6vw,4.75rem)]`}
              >
                {POSTCARD_COPY.front}
              </p>
              <motion.span
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(112deg,transparent_30%,rgba(255,255,255,0.16)_44%,rgba(255,255,255,0.05)_52%,transparent_60%)]"
                style={{ x: gloss }}
              />
            </div>
            <motion.span aria-hidden className="absolute inset-0 bg-[#01141d]" style={{ opacity: shade }} />
          </div>

          {/* Reverso: la carta, la estampilla de los 60 años y la dirección. */}
          <div
            className={`${FACE} flex flex-col-reverse justify-end relative gap-4 p-5 text-primary md:grid md:grid-cols-[minmax(0,1.75fr)_auto_minmax(0,1fr)] md:gap-0 md:p-7`}
            style={{ ...CARD, ...HIDDEN_BACK, transform: `rotateY(180deg) translateZ(${THICKNESS / 2}px)` }}
          >
            <div className={`${PEN} space-y-3 text-base leading-[1.45] md:self-center md:pr-5 md:text-lg lg:text-base xl:text-[calc(1.1rem*var(--font-scale))] xl:leading-[1.5]`}>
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
                {/* Estampilla: una foto del Retorno a una sola tinta. */}
                <div className="flex h-[108px] w-[84px] bg-[#faf4e6] p-[7px] md:h-[144px] md:w-[108px] md:p-2" style={PERFORATED}>
                  <div className="flex w-full flex-col bg-[#a63f18] text-center text-[#fff6df]">
                    <div className="relative isolate flex-1 overflow-hidden bg-[#a63f18]">
                      <Image
                        src={STAMP_PHOTO}
                        alt=""
                        fill
                        sizes="180px"
                        draggable={false}
                        className="object-cover object-[78%_60%] mix-blend-screen contrast-125 grayscale"
                      />
                    </div>
                    <p className="pb-1 pt-0.5 leading-none">
                      <span className={`${youngSerif.className} text-base lining-nums leading-none md:text-xl`}>
                        {NEXT_RETURN_YEAR - FIRST_RETURN_YEAR} {POSTCARD_COPY.stampUnit}
                      </span>
                      <span className="mt-0.5 hidden text-xs font-semibold leading-none md:block">
                        {FIRST_RETURN_YEAR}–{NEXT_RETURN_YEAR}
                      </span>
                    </p>
                  </div>
                </div>
                <Postmark />
              </div>
              <p className={`${PEN} order-1 text-base leading-snug md:order-none md:text-lg`}>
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

/** Matasellos con el nombre del pueblo, encima de la estampilla: tinta de sello, que no marca parejo. */
function Postmark() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 200 110"
      className="absolute -left-25 top-1 hidden w-40 -rotate-12 text-[#1d2c36] opacity-85 mix-blend-multiply md:block"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <filter id="postmark-ink" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency=".09 .13" numOctaves="3" seed="4" />
        <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -5 3.6" result="worn" />
        <feComposite in="SourceGraphic" in2="worn" operator="in" />
      </filter>
      <g filter="url(#postmark-ink)">
        <circle cx="55" cy="55" r="50" />
        <circle cx="55" cy="55" r="32" />
        <path d="M110 35q11-8 22 0t22 0t22 0M110 55q11-8 22 0t22 0t22 0M110 75q11-8 22 0t22 0t22 0" />
        <path id="postmark-arc" d="M55 55m-37 0a37 37 0 1 1 74 0a37 37 0 1 1 -74 0" stroke="none" />
        <text className={montserrat.className} fill="currentColor" stroke="none" fontSize="13" fontWeight="700">
          <textPath href="#postmark-arc" textLength="225">
            {POSTCARD_COPY.postmark}
          </textPath>
        </text>
      </g>
    </svg>
  );
}
