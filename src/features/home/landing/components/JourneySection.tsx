import { kalam, montserrat } from "../config/fonts.config";
import { JOURNEY_COPY, JOURNEY_STEPS } from "../config/landing.config";
import { CURVED_TOP, SECTION_TOP, UNDER_CURVE } from "../config/sections.config";
import WaveEdge from "./WaveEdge";

/** Color del número de cada etapa, recorriendo la paleta. */
const STEP_COLORS = ["bg-secondary", "bg-accent-green", "bg-accent-yellow", "bg-accent-red"];

/**
 * "Así es el Retorno" (ancla `#el-retorno`): las etapas del Retorno en orden,
 * una después de la otra. En escritorio van todas en una fila horizontal;
 * en tablet se acomodan en varias filas y en celular una debajo de otra.
 */
export default function JourneySection() {
  return (
    <section
      id="el-retorno"
      aria-labelledby="el-retorno-title"
      className={`${CURVED_TOP} scroll-mt-24 bg-primary ${SECTION_TOP} text-text-inverse ${UNDER_CURVE}`}
    >
      <WaveEdge className="text-primary" flip />
      <div className="relative mx-auto max-w-6xl px-6 lg:px-10">
        <div className="text-center">
          <p className="mb-1 text-xs font-bold uppercase tracking-[0.18em] text-secondary">{JOURNEY_COPY.eyebrow}</p>
          <h2 id="el-retorno-title" className={`${kalam.className} text-3xl font-bold leading-tight md:text-4xl`}>
            {JOURNEY_COPY.title}
          </h2>
          <p className="mt-1 text-sm text-text-inverse/85 md:text-base">{JOURNEY_COPY.intro}</p>
        </div>

        <ol className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {JOURNEY_STEPS.map((step, i) => (
            <li key={step.title} className="flex flex-col gap-1.5 rounded-2xl bg-[#fff8ea] p-4 text-primary shadow-[0_10px_24px_rgba(0,0,0,0.2)]">
              <span
                aria-hidden
                className={`mb-1 flex size-8 items-center justify-center rounded-full text-sm font-bold text-text-inverse ${
                  STEP_COLORS[i % STEP_COLORS.length]
                }`}
              >
                {i + 1}
              </span>
              <p className={`${montserrat.className} text-[11px] font-bold uppercase tracking-[0.14em] text-secondary`}>{step.when}</p>
              <h3 className={`${kalam.className} text-xl font-bold leading-tight`}>{step.title}</h3>
              <p className="text-sm leading-relaxed text-text">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
