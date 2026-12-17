"use client";

import { useState } from "react";
import { ArrowDownIcon } from "@heroicons/react/24/solid";
import CroppedLogo, { LOGO_CARAVANA_2028_SOLA } from "@/components/common/CroppedLogo";
import { youngSerif } from "../config/fonts.config";
import { HERO_COPY } from "../config/landing.config";
import { glideTo } from "../utils/glideTo";
import HeroMemories from "./HeroMemories";
import RibbonLink from "./RibbonLink";

/**
 * Portada: el logo "Caravana del Retorno 2028" (con un h1 accesible), el
 * lema y las acciones al centro, rodeados por un álbum de fotos que cae sobre
 * la mesa al cargar (ver `HeroMemories`).
 *
 * El fondo es una estampa de la misma mano que el resto de la página: las lomas
 * del pueblo (`public/home/portada.svg`) y, detrás, los rayos tallados
 * (`rayos.svg`), centrados en el logo para que siempre lo rodeen.
 *
 * Detalles:
 * - El logo, el lema y los botones se ven desde el primer instante.
 * - Al tocar el logo, las fotos estallan en confeti y se colorean en orden.
 * - En celular el contenido va abajo, completo en la primera vista, y las fotos
 *   arriba; en tableta, arriba y abajo; en `wide`, a los lados.
 * - Alto: pantalla completa menos el header. La franja de valores no se ve
 *   aquí; aparece al bajar (ver `ValuesTicker`).
 */
export default function LandingHero() {
  const [party, setParty] = useState(0);

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-[#fdf5e4]"
    >
      {/* Capas del fondo: los rayos (en el logo, -z-10) quedan detrás de las lomas, y las lomas detrás de las fotos. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-[5] bg-[url(/home/portada.svg)] bg-cover bg-bottom" />
      {/* El contenido no tapa las fotos al cursor: solo sus botones lo reciben. */}
      <div className="pointer-events-none flex min-h-[calc(100svh-32px)] md:min-h-[calc(100svh-48px)] lg:min-h-[calc(100svh-64px)] xl:min-h-[calc(100svh-72px)] items-end pb-[clamp(1.5rem,(100svh-42rem)/2,8rem)] pt-16 md:items-center md:py-10">
        <div className="relative w-full wide:static">
          <HeroMemories party={party} />
          <div className="relative mx-auto flex max-w-xl flex-col items-center px-6 text-center wide:max-w-[40vw] wide:px-0">
            <h1 id="hero-title" className="sr-only">
              Caravana del Retorno a Florencia 2028
            </h1>
            <div className="relative w-[min(76vw,20rem)] wide:w-[min(37vw,36rem,100svh-17rem)]">
              {/* Los rayos salen del logo: van centrados en él, detrás de las lomas y de las fotos. */}
              <span
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square w-[500%] -translate-x-1/2 -translate-y-1/2 bg-[url(/home/rayos.svg)] bg-contain bg-no-repeat"
              />
              <button
                type="button"
                onClick={() => setParty((n) => n + 1)}
                aria-label="Celebrar"
                className="pointer-events-auto block w-full cursor-pointer rounded-[2rem] transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                {/* El SVG trae fondo blanco sólido: "multiply" lo vuelve transparente. */}
                <CroppedLogo logo={LOGO_CARAVANA_2028_SOLA} className="w-full mix-blend-multiply" />
              </button>
            </div>

            <p
              className={`${youngSerif.className} mt-[min(3svh,1.5rem)] text-balance text-[calc(clamp(1.35rem,2vw,2.125rem)*var(--font-scale))] leading-[1.15] tracking-[-0.01em] text-primary wide:mt-8`}
            >
              {HERO_COPY.motto}
            </p>
            <p className="mt-3 text-balance text-base text-text wide:mt-4">{HERO_COPY.intro}</p>

            <div className="pointer-events-auto mt-[min(3svh,1.5rem)] flex flex-col items-center gap-2 wide:mt-7">
              {/* Acción principal: letrero de carroza que se hunde al presionarlo. */}
              <RibbonLink href={HERO_COPY.cta.href}>{HERO_COPY.cta.label}</RibbonLink>
              {/* Acción secundaria: enlace siempre subrayado, centrado debajo. */}
              <a
                href={HERO_COPY.more.href}
                onClick={glideTo}
                className="group mt-1 inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-sm px-2 text-base font-semibold text-primary focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span className="underline decoration-2 underline-offset-[6px] transition-colors group-hover:decoration-secondary">
                  {HERO_COPY.more.label}
                </span>
                <ArrowDownIcon className="size-4 transition-transform group-hover:translate-y-1" aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
