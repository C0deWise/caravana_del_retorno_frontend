"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownIcon, ArrowRightIcon } from "@heroicons/react/24/solid";
import { youngSerif } from "../config/fonts.config";
import { PILLARS, PILLARS_HINT, PILLARS_TITLE } from "../config/landing.config";
import { glideTo } from "../utils/glideTo";
import Dove from "./Dove";

/** Foto que se ve al abrir cada puerta, en el orden de `PILLARS`, y la parte que no se recorta. */
const PHOTOS = [
  { src: "/fotos/foto-retorno-10.jpeg", focus: "50% 50%" },
  { src: "/fotos/foto-retorno-08.jpeg", focus: "50% 50%" },
  { src: "/fotos/foto-retorno-13.jpeg", focus: "72% 50%" },
  { src: "/fotos/foto-retorno-16.jpeg", focus: "50% 30%" },
] as const;

/** Estampa de `public/home/pilares`. */
const art = (name: string) => `url(/home/pilares/${name}.svg)`;

type Box = [x: number, y: number, width: number, height: number];

/**
 * Hueco de cada puerta dentro del dibujo, en % del ancho y del alto, medido
 * sobre los SVG: `small` es la casa de dos pisos (celular; las dos primeras son
 * ventanas) y `large`, la de un piso. `label` es la franja del nombre.
 */
const BAYS: readonly { small: Box; smallLabel: Box; large: Box; largeLabel: Box }[] = [225, 475, 725, 975].map((center, i) => {
  const column = i % 2 ? 247 : 79;
  const upstairs = i < 2;
  return {
    small: [column / 4, ((upstairs ? 166 : 352) / 520) * 100, (upstairs ? 74 : 76) / 4, ((upstairs ? 82 : 130) / 520) * 100],
    smallLabel: [column / 4 - 9.5, ((upstairs ? 113 : 310) / 520) * 100, 38, ((upstairs ? 35 : 24) / 520) * 100],
    large: [(center - 54) / 12, (286 / 524) * 100, 9, (184 / 524) * 100],
    largeLabel: [(center - 108) / 12, (207 / 524) * 100, 18, (54 / 524) * 100],
  };
});

/** Pasa las dos medidas de una caja a variables; `PLACE` elige según la pantalla. */
const place = (small: Box, large: Box) =>
  Object.fromEntries(
    (["x", "y", "w", "h"] as const).flatMap((key, i) => [
      [`--s${key}`, `${small[i]}%`],
      [`--l${key}`, `${large[i]}%`],
    ]),
  ) as CSSProperties;
const PLACE =
  "absolute left-[var(--sx)] top-[var(--sy)] h-[var(--sh)] w-[var(--sw)] md:left-[var(--lx)] md:top-[var(--ly)] md:h-[var(--lh)] md:w-[var(--lw)]";

/**
 * "Nuestros pilares" como una casa del pueblo, tallada como un grabado de color
 * (la misma mano que el recorrido). Cada pilar es una puerta: al tocarla
 * se abre, deja ver su foto y arriba, junto al título, aparece lo que cuenta.
 *
 * - Empieza cerrada, con una invitación a tocar. Nada se mueve solo.
 * - En celular la casa tiene dos pisos: ventanas arriba y puertas abajo.
 * - Los textos ocupan la misma celda: al cambiar de puerta la casa no salta.
 */
export default function PillarsHouse() {
  const [open, setOpen] = useState<number | null>(null);
  const textState = (visible: boolean) =>
    `col-start-1 row-start-1 transition-opacity duration-500 ${visible ? "" : "invisible opacity-0"}`;

  return (
    <div>
      <div className="grid gap-3 px-1 md:grid-cols-[auto_minmax(0,1fr)] md:gap-14 md:px-6">
        <h2
          id="pilares-title"
          className={`${youngSerif.className} text-[calc(clamp(2rem,3.6vw,3.25rem)*var(--font-scale))] leading-[1.05] tracking-[-0.015em] text-primary md:max-w-[7ch]`}
        >
          {PILLARS_TITLE}
        </h2>
        <div aria-live="polite" className="grid md:pt-1.5">
          <p className={`${textState(open === null)} text-lg text-text md:text-xl`}>{PILLARS_HINT}</p>
          {PILLARS.map((pillar, i) => (
            <div key={pillar.title} id={`pilar-${i}`} className={textState(open === i)}>
              <p className="max-w-[62ch] text-pretty text-base leading-normal text-text md:text-lg md:leading-normal">
                <strong className="text-primary">{pillar.title}.</strong> {pillar.description}
              </p>
              <PillarLink href={pillar.href} label={pillar.action} />
            </div>
          ))}
        </div>
      </div>

      {/* El dibujo crece hasta donde dejan el ancho y el alto de la pantalla. */}
      <div className="relative mx-auto mt-2 w-[clamp(17rem,(100svh-21rem)*0.769,100%)] md:mt-3 md:w-[clamp(34rem,(100svh-20.5rem)*2.29,100%)]">
        {/* Cordillera: llega hasta la línea del piso, de lado a lado. */}
        <div
          aria-hidden
          className="absolute bottom-[7.3%] left-1/2 h-[72%] w-screen -translate-x-1/2 bg-cover bg-top bg-no-repeat md:bottom-[10.3%] md:h-[88%]"
          style={{ backgroundImage: art("montanas") }}
        />
        <div
          className="relative aspect-[400/520] bg-[image:var(--small)] bg-[length:100%_100%] [container-type:inline-size] md:aspect-[1200/524] md:bg-[image:var(--large)]"
          style={{ "--small": art("casa-celular"), "--large": art("casa-grande") } as CSSProperties}
        >
          <ul>
            {PILLARS.map((pillar, i) => {
              const bay = BAYS[i];
              const isOpen = open === i;
              /** En celular, las dos primeras son ventanas del segundo piso. */
              const upstairs = i < 2;
              return (
                <li key={pillar.title} className="group">
                  <div aria-hidden className={`${PLACE} [perspective:800px] ${isOpen ? "z-[1]" : ""}`} style={place(bay.small, bay.large)}>
                    <div className="absolute inset-0 overflow-hidden">
                      <Image
                        src={PHOTOS[i].src}
                        alt=""
                        fill
                        sizes="420px"
                        style={{ objectPosition: PHOTOS[i].focus }}
                        className={`object-cover transition-transform duration-1000 ease-out motion-reduce:transition-none ${isOpen ? "scale-100" : "scale-[1.2]"}`}
                      />
                    </div>
                    <Leaf side="left" open={isOpen} index={i} upstairs={upstairs} />
                    <Leaf side="right" open={isOpen} index={i} upstairs={upstairs} />
                    {upstairs && (
                      <span
                        className="absolute left-1/2 top-[84%] aspect-[120/50] w-[162%] -translate-x-1/2 bg-contain md:hidden"
                        style={{ backgroundImage: art("jardinera") }}
                      />
                    )}
                  </div>
                  <h3 className={`${PLACE} flex items-center justify-center text-center`} style={place(bay.smallLabel, bay.largeLabel)}>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`pilar-${i}`}
                      className={`${youngSerif.className} cursor-pointer text-balance text-[max(0.8rem,4.3cqw)] leading-[1.05] text-primary focus:outline-none after:absolute after:inset-x-0 after:-bottom-[var(--reach)] after:top-0 after:z-10 after:rounded-sm focus-visible:after:border-[3px] focus-visible:after:border-accent-red md:text-[max(0.85rem,1.95cqw)] md:after:-bottom-[400%] ${
                        upstairs ? "[--reach:330%]" : "[--reach:620%]"
                      }`}
                    >
                      {pillar.title}
                    </button>
                  </h3>
                </li>
              );
            })}
          </ul>
          <Dove />
        </div>
      </div>
    </div>
  );
}

/** Hoja de puerta (o postigo, en las ventanas de celular). Se abre hacia afuera. */
function Leaf({ side, open, index, upstairs }: { side: "left" | "right"; open: boolean; index: number; upstairs: boolean }) {
  const left = side === "left";
  const pose = open
    ? left
      ? "[transform:rotateY(-112deg)]"
      : "[transform:rotateY(112deg)]"
    : left
      ? "group-hover:[transform:rotateY(-20deg)]"
      : "group-hover:[transform:rotateY(20deg)]";
  return (
    <span
      className={`absolute inset-y-0 w-1/2 transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none ${
        left ? "left-0 origin-left" : "right-0 origin-right"
      } ${pose}`}
    >
      <span
        className={`absolute inset-0 bg-[image:var(--small)] bg-[length:100%_100%] md:bg-[image:var(--large)] ${left ? "" : "-scale-x-100"}`}
        style={
          {
            "--small": art(`${upstairs ? "ventana" : "puerta"}-${index + 1}`),
            "--large": art(`puerta-${index + 1}`),
          } as CSSProperties
        }
      />
    </span>
  );
}

/** Enlace del pilar: baja suavemente si es una sección de esta misma página. */
function PillarLink({ href, label }: { href: string; label: string }) {
  const inPage = href.startsWith("#");
  const Icon = inPage ? ArrowDownIcon : ArrowRightIcon;
  const className =
    "group/link inline-flex min-h-11 w-fit shrink-0 items-center gap-2 rounded-sm text-lg font-semibold text-primary focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary";
  const content = (
    <>
      <span className="underline decoration-secondary decoration-2 underline-offset-[6px]">{label}</span>
      <Icon
        aria-hidden
        className={`size-4 transition-transform ${inPage ? "group-hover/link:translate-y-1" : "group-hover/link:translate-x-1"}`}
      />
    </>
  );
  return inPage ? (
    <a href={href} onClick={glideTo} className={className}>
      {content}
    </a>
  ) : (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}
