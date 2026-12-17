"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { SECTION_TITLE, youngSerif } from "../config/fonts.config";
import { CHIVA_BOARD, JOURNEY_COPY, JOURNEY_STEPS } from "../config/landing.config";
import { useCaravanRoad } from "../hooks/useCaravanRoad";
import { Campero, Chiva, ChivaSide, Moto } from "./journey/CaravanVehicles";
import { NearRidge } from "./journey/JourneyScenery";
import ParadeBelt from "./journey/ParadeBelt";
import RoadSign from "./journey/RoadSign";

/** Estampas tipo grabado, en `public/home/viaje` (la misma mano que la casa de los pilares). */
const scene = (name: string) => `/home/viaje/${name}.svg`;

/** Los vehículos parten de la esquina de la escena; `useCaravanRoad` los ubica. */
const VEHICLE = "absolute left-0 top-0 will-change-transform";
const JOINING =
  "origin-bottom scale-0 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-data-[joined]/scene:scale-100";

const STEP_TITLE = `${youngSerif.className} text-balance text-[calc(clamp(1.5rem,2.2vw,2rem)*var(--font-scale))] leading-[1.05] tracking-[-0.015em]`;
/**
 * Título y texto de las dos primeras. En pantallas anchas el letrero y el título
 * van en un solo renglón, para que el dibujo y el texto de ambas quepan juntos
 * en la pantalla, al 100 %.
 */
const PAIR_HEAD = "mt-4 flex flex-wrap items-center gap-x-3 gap-y-3 lg:mt-0";
const PAIR_SIGN = "lg:px-[1.6em]! lg:text-base!";
const PAIR_TITLE = `${youngSerif.className} text-balance text-[calc(1.5rem*var(--font-scale))] leading-[1.05] tracking-[-0.015em] lg:text-[calc(1.55rem*var(--font-scale))]`;
const PAIR_TEXT = "mt-3 max-w-[46ch] text-pretty text-base text-text leading-relaxed lg:mt-2.5 lg:max-w-none lg:leading-normal";
const STEP_TEXT = "mt-3 max-w-[46ch] text-pretty text-base text-text leading-relaxed";
/** Contenido de una parada: en celular deja libre el carril de la carretera. */
const STOP = "group/stop mx-auto w-full max-w-6xl pl-[5.25rem] pr-5 sm:pl-32 sm:pr-8";
/** Las dos primeras van lado a lado en pantallas anchas, alineadas con el resto de la página. */
const ROW_EDGE = "max(2.5rem, 50vw - 33.5rem)";
/**
 * Estampa y vía de la fila: la estampa se apoya sobre la carretera que pasa debajo.
 * Su alto es lo que sobra de la pantalla (31rem: header, título, vía, texto y franja).
 */
const ROW_PRINT = "lg:flex lg:aspect-[92/60] lg:h-[clamp(11rem,100svh-31rem,20.5rem)] lg:max-w-full lg:items-end";
const ROW_LANE = "hidden lg:block lg:h-26";

/**
 * "Así es el Retorno" (ancla `#el-retorno`): la carretera a casa, en estampas
 * talladas sobre papel. En pantallas anchas las colonias se preparan y la
 * partida van lado a lado: la chiva pasa por debajo, de lado, dobla, baja con
 * los demás carros a Florencia, y tras los días del Retorno vuelve a salir. En
 * celular la carretera baja derecho por la izquierda.
 *
 * La vía se entinta a medida que la chiva la recorre con el scroll. El
 * movimiento está en `useCaravanRoad`. Sin JavaScript o con movimiento
 * reducido, el contenido se lee igual, en orden y completo.
 */
export default function JourneySection() {
  const { sceneRef, geometry } = useCaravanRoad();
  const [prepare, departure, arrival, reunion, farewell] = JOURNEY_STEPS;

  return (
    <section id="el-retorno" aria-labelledby="el-retorno-title" className="relative scroll-mt-4 bg-[#fdf5e4] text-primary">
      <style>{`
        @keyframes sign-swing{0%{rotate:0deg}25%{rotate:5deg}50%{rotate:-3deg}75%{rotate:1.5deg}100%{rotate:0deg}}
      `}</style>

      <div ref={sceneRef} className="group/scene relative isolate overflow-x-clip">
        {/* Carretera y caravana, detrás del contenido y del pueblo. */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          {geometry && (
            <>
              <Road d={geometry.d} width={geometry.width} height={geometry.height} />
              {/* Tramo horizontal ya recorrido: recorta de izquierda a derecha. */}
              {geometry.rowY > 0 && (
                <div className="absolute inset-x-0 top-0 overflow-hidden" style={{ height: geometry.rowY + 36 }}>
                  <div data-lit-row className="absolute inset-0 overflow-hidden will-change-transform">
                    <div className="h-full will-change-transform">
                      <Road d={geometry.d} width={geometry.width} height={geometry.height} lit />
                    </div>
                  </div>
                </div>
              )}
              <div data-lit className="absolute inset-0 overflow-hidden will-change-transform">
                <div className="h-full will-change-transform">
                  <Road d={geometry.d} width={geometry.width} height={geometry.height} lit />
                </div>
              </div>
              {/* La vía aparece de a poco, como si viniera de lejos. */}
              <div className="absolute inset-x-0 top-0 h-36 bg-linear-to-b from-[#fdf5e4] to-transparent lg:hidden" />
            </>
          )}
          <div className={geometry ? "" : "invisible"}>
            <div data-vehicle="2" className={VEHICLE}>
              <div className="w-7 -translate-x-1/2 -translate-y-full lg:w-9">
                <div className={`${JOINING} delay-200`}>
                  <Moto />
                </div>
              </div>
            </div>
            <div data-vehicle="1" className={VEHICLE}>
              <div className="w-11 -translate-x-1/2 -translate-y-full lg:w-14">
                <div className={JOINING}>
                  <Campero />
                </div>
              </div>
            </div>
            <div data-vehicle="0" className={VEHICLE}>
              <div className="w-[4.9rem] -translate-x-1/2 -translate-y-[85%] transition-opacity duration-200 group-data-[side]/scene:opacity-0 lg:w-[6.4rem]">
                <Chiva going={CHIVA_BOARD.going} leaving={CHIVA_BOARD.leaving} />
              </div>
              {/* De lado, en el tramo horizontal. */}
              <div className="absolute left-0 top-3 w-36 -translate-x-1/2 -translate-y-full opacity-0 transition-opacity duration-200 group-data-[side]/scene:opacity-100">
                <ChivaSide />
              </div>
            </div>
          </div>
        </div>

        <div className={`${STOP} relative pb-8 pt-10 lg:flex lg:items-end lg:gap-8 lg:px-10 lg:pb-4 lg:pt-7`}>
          <h2
            id="el-retorno-title"
            className={`${youngSerif.className} ${SECTION_TITLE} text-balance lg:max-w-none lg:shrink-0`}
          >
            {JOURNEY_COPY.title}
          </h2>
          <p className="mt-3 max-w-[30ch] text-base text-text md:text-lg lg:mt-0 lg:max-w-none lg:pb-0.5">{JOURNEY_COPY.intro}</p>
        </div>

        <ol className="relative lg:grid lg:grid-cols-2">
          {/* 1. En cada ciudad */}
          <li
            data-road="0.84"
            className={`${STOP} relative lg:m-0 lg:max-w-none lg:pb-64 lg:pl-[var(--edge)] lg:pr-[calc(max(7rem,var(--edge))+2rem-var(--edge))]`}
            style={{ "--edge": ROW_EDGE } as CSSProperties}
          >
            {/* La cordillera, detrás de la carretera y a todo el ancho. */}
            <div
              aria-hidden
              className="absolute bottom-0 left-0 -z-10 hidden h-[15rem] w-screen bg-[url(/home/pilares/montanas.svg)] bg-cover bg-top bg-no-repeat lg:block"
            />
            <div className="max-w-[30rem] lg:max-w-[35rem]">
              <div className={ROW_PRINT}>
                <Scene name="preparan" width={920} height={560} />
              </div>
              <div data-row aria-hidden className={ROW_LANE} />
              <div className={PAIR_HEAD}>
                <RoadSign tone="orange" className={PAIR_SIGN}>
                  {prepare.when}
                </RoadSign>
                <h3 className={PAIR_TITLE}>{prepare.title}</h3>
              </div>
              <p className={PAIR_TEXT}>{prepare.text}</p>
            </div>
          </li>

          {/* 2. Popayán: se arma la caravana */}
          <li
            data-road="0.15"
            data-joins
            className={`${STOP} relative mt-16 pb-44 lg:m-0 lg:max-w-none lg:pb-64 lg:pl-8 lg:pr-[max(7rem,var(--edge))]`}
            style={{ "--edge": ROW_EDGE } as CSSProperties}
          >
            <div
              aria-hidden
              className="absolute bottom-0 left-1/2 -z-10 h-[16rem] w-screen -translate-x-1/2 bg-[url(/home/pilares/montanas.svg)] bg-cover bg-top bg-no-repeat lg:hidden"
            />
            <div className="max-w-[30rem] lg:max-w-[35rem]">
              <div className={ROW_PRINT}>
                <Scene name="popayan" width={920} height={600} />
              </div>
              <div aria-hidden className={ROW_LANE} />
              <div className={PAIR_HEAD}>
                <RoadSign tone="green" className={PAIR_SIGN}>
                  {departure.when}
                </RoadSign>
                <h3 className={PAIR_TITLE}>{departure.title}</h3>
              </div>
              <p className={PAIR_TEXT}>{departure.text}</p>
            </div>
          </li>

          {/* 3. La llegada: el pueblo quieto se llena de gente */}
          <li data-town="start" data-arrival className="relative z-10 bg-[#fdf5e4] pt-4 lg:col-span-2 lg:pt-6" style={{ "--fill": 0 } as CSSProperties}>
            <NearRidge className="absolute inset-x-0 bottom-[calc(100%-1px)] h-24 w-full lg:h-40" />
            <div className="mx-auto max-w-6xl items-center gap-12 px-6 lg:flex lg:px-10">
              <div className="shrink-0">
                <RoadSign tone="yellow">{arrival.when}</RoadSign>
                <h3 className={`${STEP_TITLE} mt-3`}>{arrival.title}</h3>
              </div>
              <p className={`${STEP_TEXT} lg:mt-0 lg:max-w-[60ch]`}>{arrival.text}</p>
            </div>
            {/* El pueblo quieto, solo en línea; con el scroll llegan el color y la gente. */}
            <div aria-hidden className="relative mt-3 h-60 md:aspect-[2700/575] md:h-auto">
              <Image src={scene("pueblo-quieto")} alt="" fill unoptimized className="object-cover object-[40%_center] md:object-center" />
              <Image src={scene("pueblo-fiesta")} alt="" fill unoptimized className="object-cover object-[40%_center] opacity-[var(--fill)] md:object-center" />
            </div>
          </li>

          {/* 4. El reencuentro: el desfile de las carrozas */}
          <li data-town="end" className="relative z-10 overflow-x-clip lg:col-span-2 border-y-[3px] border-primary bg-accent-yellow pb-5 pt-8 text-[#01222f] lg:pb-6">
            <div className="mx-auto max-w-6xl items-center gap-12 px-6 lg:flex lg:px-10">
              <div className="shrink-0">
                <RoadSign tone="blue">{reunion.when}</RoadSign>
                <h3 className={`${STEP_TITLE} mt-3`}>{reunion.title}</h3>
              </div>
              <p className="mt-3 max-w-[66ch] text-pretty text-base leading-relaxed lg:mt-0">{reunion.text}</p>
            </div>
            <ParadeBelt />
          </li>

          {/* 5. El regreso */}
          <li data-road="0.74" className={`${STOP} relative pb-20 pt-9 md:pt-12 lg:col-span-2 lg:px-10`}>
            <div className="items-center gap-8 sm:flex lg:w-[66%]">
              <div className="w-[15rem] shrink-0 lg:w-[min(20rem,44svh)]">
                <Scene name="despedida" width={700} height={470} />
              </div>
              <div className="mt-3 sm:mt-0">
                <RoadSign tone="orange">{farewell.when}</RoadSign>
                <h3 className={`${STEP_TITLE} mt-3`}>{farewell.title}</h3>
                <p className={STEP_TEXT}>{farewell.text}</p>
              </div>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}

/** Escena de una parada. Es decorativa: el texto de la parada ya la cuenta. */
function Scene({ name, width, height }: { name: string; width: number; height: number }) {
  return <Image src={scene(name)} alt="" width={width} height={height} unoptimized className="h-auto w-full" />;
}

/** La vía: borde, asfalto y línea central. Sin `lit` es un boceto; `lit` es lo ya recorrido, en tinta. */
function Road({ d, width, height, lit = false }: { d: string; width: number; height: number; lit?: boolean }) {
  const wide = width >= 1024;
  const size = wide ? 46 : 36;
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none" className="absolute left-0 top-0">
      <path d={d} stroke={lit ? "#fdf5e4" : "#f3d9a4"} strokeWidth={size + (wide ? 6 : 4.5)} />
      <path d={d} stroke={lit ? "#024059" : "#fbe8c3"} strokeWidth={size} />
      <path d={d} stroke={lit ? "#ffb900" : "#f3d9a4"} strokeWidth={wide ? 5 : 3} strokeDasharray={wide ? "22 20" : "13 12"} />
    </svg>
  );
}
