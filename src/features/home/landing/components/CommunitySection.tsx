"use client";

import { CURVED_TOP, SECTION_TOP, UNDER_CURVE } from "../config/sections.config";
import WaveEdge from "./WaveEdge";
import { MapPinIcon } from "@heroicons/react/24/solid";
import { kalam } from "../config/fonts.config";
import { COLONIES_COPY, INDICATOR_LABELS } from "../config/landing.config";
import { useLandingData } from "../hooks/useLandingData";

/**
 * Comunidad: cifras y colonias, 100 % del backend (`useLandingData`).
 * Un indicador sin dato o en 0 no se muestra; nunca hay números de relleno.
 * Deliberadamente no se muestra el número de retornantes.
 */
export default function CommunitySection() {
  const { colonies, finishedReturns, publications, loading } = useLandingData();

  const indicators = [
    { label: INDICATOR_LABELS.colonias, value: colonies?.length ?? null, accent: "text-secondary" },
    { label: INDICATOR_LABELS.retornos, value: finishedReturns, accent: "text-accent-green" },
    { label: INDICATOR_LABELS.publicaciones, value: publications, accent: "text-accent-yellow" },
    // Sin dato (null) o en 0 no se muestra: un "0" aislado se lee como error, no como dato.
  ].filter((indicator) => indicator.value !== null && indicator.value > 0);

  return (
    <section id="colonias" aria-labelledby="comunidad-title" className={`${CURVED_TOP} scroll-mt-24 bg-primary ${SECTION_TOP} text-text-inverse ${UNDER_CURVE}`}>
      <WaveEdge className="text-primary" />
      <div className="mx-auto grid max-w-5xl gap-10 px-6 lg:grid-cols-[1fr_1.1fr] lg:px-12">
        <div className="flex flex-col gap-6">
          <h2 id="comunidad-title" className={`${kalam.className} text-3xl font-bold md:text-4xl`}>
            {COLONIES_COPY.title}
          </h2>
          <p className="text-lg leading-relaxed text-text-inverse/85">{COLONIES_COPY.body}</p>

          {loading ? (
            <div className="h-24 animate-pulse rounded-2xl bg-text-inverse/10" aria-busy />
          ) : (
            <dl className="grid grid-cols-3 gap-4">
              {indicators.map((indicator) => (
                <div key={indicator.label}>
                  <dd className={`text-3xl font-extrabold md:text-4xl ${indicator.accent}`}>
                    {indicator.value}
                  </dd>
                  <dt className="mt-1 text-sm text-text-inverse/80">{indicator.label}</dt>
                </div>
              ))}
            </dl>
          )}
        </div>

        <div className="flex items-center">
          {loading ? (
            <div className="h-40 w-full animate-pulse rounded-2xl bg-text-inverse/10" aria-busy />
          ) : colonies && colonies.length > 0 ? (
            <ul className="flex flex-wrap gap-3">
              {colonies.map((colony) => (
                <li
                  key={colony.codigo}
                  className="flex items-center gap-2 rounded-full bg-text-inverse px-5 py-3 text-lg font-bold text-primary transition-transform hover:-translate-y-0.5"
                >
                  <MapPinIcon className="size-5 text-secondary" aria-hidden />
                  {colony.ciudad ?? colony.departamento ?? colony.pais}
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-2xl border border-dashed border-text-inverse/30 px-6 py-5 text-text-inverse/80">
              {COLONIES_COPY.empty}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
