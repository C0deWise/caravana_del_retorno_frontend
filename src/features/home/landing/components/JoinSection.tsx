import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/solid";
import { kalam } from "../config/fonts.config";
import { JOIN_COPY, SONG_VIDEO } from "../config/landing.config";
import { CURVED_TOP, SECTION_TOP, UNDER_CURVE } from "../config/sections.config";
import SongVinyl from "./SongVinyl";
import WaveEdge from "./WaveEdge";

/**
 * Color de cada opción para participar (todas con letra blanca). Se usa rojo
 * en vez de amarillo porque el blanco sobre amarillo casi no se lee.
 */
const OPTION_STYLE = ["bg-accent-red", "bg-secondary", "bg-accent-green"];

/**
 * "Somos Pueblo", al final de la página (sobre azul a todo el ancho): las
 * canciones del regreso en un disco de vinilo que asoma desde abajo y se gira
 * para cambiar de canción (ver `SongVinyl`). Sin espacio inferior: el disco
 * queda cortado por la curva de la franja blanca siguiente (`FooterGap`).
 */
export function SongSection() {
  return (
    <section aria-labelledby="cancion-title" className={`${CURVED_TOP} overflow-hidden bg-primary ${SECTION_TOP} text-text-inverse`}>
      <WaveEdge className="text-primary" />
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 text-center lg:px-12">
        <div className="flex flex-col items-center gap-3">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent-yellow">{SONG_VIDEO.eyebrow}</p>
          <h2 id="cancion-title" className={`${kalam.className} text-3xl font-bold md:text-4xl`}>
            {SONG_VIDEO.phrase}
          </h2>
        </div>
        <SongVinyl />
      </div>
    </section>
  );
}

/**
 * "Cómo ser parte" (fondo blanco que entra en olas): todos están invitados;
 * quien es de Florencia y necesita alojamiento se une a su colonia; si no la
 * encuentra, contacta al Coordinador General o a un presidente de colonia para crear
 * una nueva.
 */
export default function JoinSection() {
  return (
      <section id="como-ser-parte" aria-labelledby="ser-parte-title" className={`${CURVED_TOP} bg-bg ${SECTION_TOP} ${UNDER_CURVE}`}>
        <WaveEdge className="text-bg" flip />
        <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 lg:px-12">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-secondary">{JOIN_COPY.eyebrow}</p>
            <h2 id="ser-parte-title" className={`${kalam.className} text-3xl font-bold text-primary md:text-4xl`}>
              {JOIN_COPY.title}
            </h2>
          </div>

          <ul className="grid gap-5 md:grid-cols-3">
            {JOIN_COPY.options.map((option, i) => (
              <li
                key={option.title}
                className={`flex flex-col gap-3 rounded-[1.75rem] p-6 text-text-inverse [text-shadow:0_1px_2px_rgba(0,0,0,0.2)] transition-transform duration-200 hover:-translate-y-0.5 ${OPTION_STYLE[i]}`}
              >
                <h3 className="text-xl font-bold">{option.title}</h3>
                <p className="text-base leading-relaxed">{option.text}</p>
                {option.cta && (
                  <Link
                    href={option.cta.href}
                    className="group mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-primary py-1.5 pl-5 pr-1.5 font-bold text-text-inverse transition-colors hover:bg-[#01283a]"
                  >
                    {option.cta.label}
                    <span className="flex size-8 items-center justify-center rounded-full bg-bg text-primary transition-transform group-hover:translate-x-0.5">
                      <ArrowRightIcon className="size-4" aria-hidden />
                    </span>
                  </Link>
                )}
              </li>
            ))}
          </ul>

        </div>
    </section>
  );
}

/**
 * Curva del footer (misma forma que su máscara en `HomeFooterContent`), en un
 * lienzo de 699 × 35 que se estira al ancho.
 */
const FOOTER_CURVE =
  "M121.358 25.939C69.823 24.413 24.105 20.344 0 0H699C403.142 0 172.894 27.465 121.358 25.939";

/**
 * Franja blanca delgada, sin contenido, entre la canción (azul) y el footer
 * (azul), para que no se pegue azul con azul. Su borde de arriba repite la
 * curva del footer, así las dos curvas del final se ven iguales.
 */
export function FooterGap() {
  return (
    <div aria-hidden className={`${CURVED_TOP} h-20 bg-bg md:h-24`}>
      <svg
        viewBox="0 0 699 35"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-[calc(100%-1px)] h-[clamp(15px,2.5vw,35px)] w-full text-bg"
      >
        <g transform="rotate(180 349.5 17.5)">
          <path d={FOOTER_CURVE} fill="currentColor" />
        </g>
      </svg>
    </div>
  );
}
