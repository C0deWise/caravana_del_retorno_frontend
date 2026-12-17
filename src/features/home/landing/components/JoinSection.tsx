import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/solid";
import { youngSerif } from "../config/fonts.config";
import { JOIN_COPY, SONG_VIDEO } from "../config/landing.config";
import PrintBorder from "./PrintBorder";
import RibbonLink from "./RibbonLink";
import SongVinyl from "./SongVinyl";
import RoadSign from "./journey/RoadSign";

/**
 * "Cómo ser parte": la chiva espera con las puertas abiertas y, al lado, las
 * tres formas de subirse. Todos están invitados; quien es de Florencia y
 * necesita alojamiento se une a su colonia (la acción principal); si no la
 * encuentra, escribe para crear una nueva.
 */
export default function JoinSection() {
  return (
    <section id="como-ser-parte" aria-labelledby="ser-parte-title" className="bg-[#fdf5e4] pb-16 pt-14 text-primary md:pb-20 md:pt-16">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-center lg:gap-14 lg:px-10">
        <div>
          <RoadSign tone="orange">{JOIN_COPY.eyebrow}</RoadSign>
          <h2
            id="ser-parte-title"
            className={`${youngSerif.className} mt-4 text-balance text-[calc(clamp(2rem,2.9vw,2.75rem)*var(--font-scale))] leading-[1.08] tracking-[-0.015em]`}
          >
            {JOIN_COPY.title}
          </h2>
          <Image src="/home/viaje/sube.svg" alt="" width={1000} height={560} unoptimized className="mt-5 h-auto w-full" />
        </div>

        <ul>
          {JOIN_COPY.options.map((option, i) => (
            <li key={option.title} className={`py-6 ${i ? "border-t-[3px] border-dashed border-[#f0c98c]" : "lg:pt-0"}`}>
              <h3 className={`${youngSerif.className} text-2xl leading-tight md:text-[1.75rem]`}>{option.title}</h3>
              <p className="mt-2 max-w-[52ch] text-pretty text-base leading-relaxed text-text md:text-lg">{option.text}</p>
              {option.cta &&
                (option.cta.primary ? (
                  <RibbonLink href={option.cta.href} className="mt-5">
                    {option.cta.label}
                  </RibbonLink>
                ) : (
                  <Link
                    href={option.cta.href}
                    className="group mt-2 inline-flex min-h-11 items-center gap-2 rounded-sm text-lg font-semibold focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <span className="underline decoration-secondary decoration-2 underline-offset-[6px]">{option.cta.label}</span>
                    <ArrowRightIcon aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                ))}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/**
 * "Somos Pueblo", al final de la página: las canciones del regreso en un
 * tocadiscos, con sus carátulas (ver `SongVinyl`).
 */
export function SongSection() {
  return (
    <section
      aria-labelledby="cancion-title"
      className="relative overflow-hidden bg-primary bg-[url(/home/talla.svg)] pb-14 pt-14 text-text-inverse md:pt-16"
    >
      <PrintBorder side="top" />
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="mb-7 items-baseline gap-8 md:flex">
          <h2
            id="cancion-title"
            className={`${youngSerif.className} shrink-0 text-[calc(clamp(2rem,3.6vw,3.25rem)*var(--font-scale))] leading-[1.05] tracking-[-0.015em]`}
          >
            {SONG_VIDEO.eyebrow}
          </h2>
          <p className="mt-2 text-pretty text-lg text-text-inverse/90 md:mt-0 md:text-xl">{SONG_VIDEO.phrase}</p>
        </div>
        <SongVinyl />
      </div>
      <PrintBorder side="bottom" />
    </section>
  );
}

/** Franja de papel sobre la que se recorta la silueta del pueblo, en el borde del footer. */
export function FooterSky() {
  return <div aria-hidden className="h-16 bg-[#fdf5e4] md:h-20" />;
}
