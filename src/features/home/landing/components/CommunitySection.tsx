"use client";

import Image from "next/image";
import { youngSerif } from "../config/fonts.config";
import { COLONIES_COPY, INDICATOR_LABELS } from "../config/landing.config";
import { useLandingData } from "../hooks/useLandingData";
import PrintBorder from "./PrintBorder";
import RoadSign, { type SignTone } from "./journey/RoadSign";

/** Cada colonia lleva su letrero, como su carroza en el desfile. */
const SIGN_TONES: readonly SignTone[] = ["orange", "red", "yellow", "green"];

/**
 * Comunidad: cifras y colonias, 100 % del backend (`useLandingData`).
 * Un indicador sin dato o en 0 no se muestra; nunca hay números de relleno.
 * Deliberadamente no se muestra el número de retornantes.
 *
 * Abajo, florencianos de la mano frente a las ciudades donde viven, aquí y en
 * el exterior (`colonias.svg`, decorativo).
 */
export default function CommunitySection() {
  const { colonies, finishedReturns, publications, loading } = useLandingData();

  const indicators = [
    { label: INDICATOR_LABELS.colonias, value: colonies?.length ?? null, accent: "text-secondary" },
    { label: INDICATOR_LABELS.retornos, value: finishedReturns, accent: "text-[#7fd1a6]" },
    { label: INDICATOR_LABELS.publicaciones, value: publications, accent: "text-accent-yellow" },
    // Sin dato (null) o en 0 no se muestra: un "0" aislado se lee como error, no como dato.
  ].filter((indicator) => indicator.value !== null && indicator.value > 0);

  return (
    <section
      id="colonias"
      aria-labelledby="comunidad-title"
      className="relative scroll-mt-4 bg-primary bg-[url(/home/talla.svg)] pt-16 text-text-inverse md:pt-20"
    >
      <PrintBorder side="top" />
      <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-10">
        <div>
          <h2
            id="comunidad-title"
            className={`${youngSerif.className} text-balance text-[calc(clamp(2rem,3.6vw,3.25rem)*var(--font-scale))] leading-[1.05] tracking-[-0.015em]`}
          >
            {COLONIES_COPY.title}
          </h2>
          <p className="mt-4 max-w-[46ch] text-pretty text-lg leading-relaxed text-text-inverse/90">{COLONIES_COPY.body}</p>

          {loading ? (
            <div className="mt-6 h-20 animate-pulse rounded-sm bg-text-inverse/10" aria-busy />
          ) : (
            indicators.length > 0 && (
              <dl className="mt-7 flex flex-wrap gap-x-10 gap-y-4">
                {indicators.map((indicator) => (
                  <div key={indicator.label} className="flex flex-col-reverse">
                    <dt className="mt-1 text-base text-text-inverse/85">{indicator.label}</dt>
                    <dd className={`${youngSerif.className} text-5xl lining-nums leading-none ${indicator.accent}`}>{indicator.value}</dd>
                  </div>
                ))}
              </dl>
            )
          )}
        </div>

        {loading ? (
          <div className="h-40 w-full animate-pulse rounded-sm bg-text-inverse/10" aria-busy />
        ) : colonies && colonies.length > 0 ? (
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-5">
            {colonies.map((colony, i) => (
              <li key={colony.codigo} className={`transition-transform duration-300 hover:-translate-y-1 ${i % 2 ? "rotate-2" : ""}`}>
                <RoadSign tone={SIGN_TONES[i % SIGN_TONES.length]}>
                  {colony.ciudad ?? colony.departamento ?? colony.pais}
                </RoadSign>
              </li>
            ))}
          </ul>
        ) : (
          <p className="max-w-[40ch] text-lg text-text-inverse/90">{COLONIES_COPY.empty}</p>
        )}
      </div>

      <div aria-hidden className="relative mt-8 h-44 sm:h-56 lg:aspect-[2000/330] lg:h-auto">
        <Image src="/home/viaje/colonias.svg" alt="" fill unoptimized className="object-cover object-bottom" />
      </div>
    </section>
  );
}
