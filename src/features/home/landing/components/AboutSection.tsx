import { youngSerif } from "../config/fonts.config";
import { ABOUT_COPY } from "../config/landing.config";
import PillarsHouse from "./PillarsHouse";
import Postcard from "./Postcard";
import PrintBorder from "./PrintBorder";

/**
 * 1. "¿Quiénes somos?" (ancla `#quienes-somos`): fondo azul a todo el ancho,
 *    con el título y la frase principal siempre visibles y, al lado (debajo en
 *    celular y tableta), una postal que gira y trae atrás el resto del texto.
 * 2. "Nuestros pilares": una casa del pueblo en grabado, con una puerta
 *    por pilar (ver `PillarsHouse`).
 */
export default function AboutSection() {
  return (
    <>
      <section
        id="quienes-somos"
        aria-labelledby="quienes-somos-title"
        className="relative bg-primary bg-[url(/home/talla.svg)] pb-14 pt-16 text-text-inverse md:pt-20"
      >
        <PrintBorder side="top" />
        <div className="mx-auto grid max-w-[82rem] gap-8 px-5 md:px-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:items-center lg:gap-14">
          <div>
            <p className="font-semibold text-secondary">{ABOUT_COPY.eyebrow}</p>
            <h2
              id="quienes-somos-title"
              className={`${youngSerif.className} mt-2 text-balance text-[calc(clamp(2.25rem,4.4vw,4.25rem)*var(--font-scale))] leading-[1.02] tracking-[-0.015em]`}
            >
              {ABOUT_COPY.title}
            </h2>
            <p className="mt-5 max-w-[30ch] text-pretty text-xl font-semibold leading-snug">{ABOUT_COPY.lead}</p>
          </div>
          <Postcard />
        </div>
        <PrintBorder side="bottom" />
      </section>

      <section
        aria-labelledby="pilares-title"
        className="relative overflow-hidden bg-[#fdf5e4] px-4 pb-8 pt-12 md:px-8 md:pb-10 md:pt-14"
      >
        <div className="relative mx-auto max-w-5xl">
          <PillarsHouse />
        </div>
      </section>
    </>
  );
}
