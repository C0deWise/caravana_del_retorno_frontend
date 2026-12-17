"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, PauseIcon, PlayIcon } from "@heroicons/react/24/solid";
import { kalam, montserrat } from "../config/fonts.config";
import { ABOUT_COPY, ANNIVERSARY_COPY, PILLARS, PILLARS_TITLE, VALUES } from "../config/landing.config";
import { CURVED_TOP, SECTION_TOP, UNDER_CURVE } from "../config/sections.config";
import WaveEdge from "./WaveEdge";

/** Crema de los paneles (como el papel de la referencia). */
const CREAM = "bg-[#fff8ea]";

/** Las 10 fotos reales del Retorno, para la fila de tarjetas. */
const ABOUT_ROW = Array.from({ length: 10 }, (_, i) => `/fotos/foto-retorno-${String(i + 1).padStart(2, "0")}.jpeg`);

/** Inclinación alterna de las tarjetas (suave, como cartas sobre la mesa). */
const TILT = ["-rotate-3", "rotate-2", "-rotate-1", "rotate-3", "-rotate-2", "rotate-1"];

/** Etiquetas de las tarjetas: los valores de la Caravana (no describen la foto). */
const TAG_COLOR = ["bg-secondary", "bg-accent-green", "bg-accent-yellow", "bg-accent-red"];

/** A dónde lleva el "Ver más" de cada pilar, su color y su foto. */
const PILLAR_META: Record<string, { href: string; color: string; photo: string }> = {
  Colonias: { href: "#colonias", color: "bg-secondary", photo: "/fotos/foto-retorno-10.jpeg" },
  "Caravana del Retorno": { href: "#el-retorno", color: "bg-accent-green", photo: "/fotos/foto-retorno-01.jpeg" },
  Donaciones: { href: "/donar", color: "bg-accent-yellow", photo: "/fotos/foto-retorno-05.jpeg" },
  Patrimonio: { href: "/historia", color: "bg-accent-red", photo: "/fotos/foto-retorno-08.jpeg" },
};

/**
 * 1. "¿Quiénes somos?" (ancla `#quienes-somos`): panel crema sobre fondo
 *    blanco que pasa a azul a todo el ancho desde la mitad (borde en olas),
 *    con el texto institucional y una fila de tarjetas de fotos reales,
 *    levemente inclinadas (se enderezan al pasar el mouse), con una etiqueta
 *    de valor. La fila avanza sola (pausable; quieta con movimiento reducido).
 * 2. "Nuestros pilares": fondo blanco a todo el ancho que entra en olas sobre
 *    el azul; los cuatro pilares se ven a la vez, de izquierda a derecha, cada
 *    uno con su foto, ícono, descripción y un "Ver más".
 */
export default function AboutSection() {
  const [paused, setPaused] = useState(false);
  const row = [...ABOUT_ROW, ...ABOUT_ROW];

  return (
    <>
      <section
        id="quienes-somos"
        aria-labelledby="quienes-somos-title"
        className={`relative scroll-mt-24 px-4 pt-10 md:px-8 ${UNDER_CURVE}`}
      >
        {/* Azul de la mitad hacia abajo, a todo el ancho y con borde derretido arriba. */}
        <span aria-hidden className="absolute inset-x-0 bottom-0 top-[45%] bg-primary">
          <WaveEdge className="text-primary" />
        </span>
        <div className={`relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] ${CREAM} py-10 shadow-[0_24px_60px_rgba(2,64,89,0.25)]`}>
          <div className="mx-auto max-w-2xl px-6 text-center">
            <p className={`${montserrat.className} mb-2 text-xs font-bold uppercase tracking-[0.18em] text-secondary`}>
              {ABOUT_COPY.eyebrow}
            </p>
            <h2 id="quienes-somos-title" className={`${kalam.className} text-3xl font-bold leading-tight text-primary md:text-4xl`}>
              {ABOUT_COPY.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text md:text-base">{ABOUT_COPY.body}</p>
            <p className={`${montserrat.className} mx-auto mt-4 w-fit rounded-full bg-primary px-4 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-text-inverse`}>
              {ANNIVERSARY_COPY}
            </p>
          </div>

          {/* Fila de tarjetas en movimiento. */}
          <div className="group/row relative mt-6">
            <style>{"@keyframes about-row{from{transform:translateX(0)}to{transform:translateX(-50%)}}"}</style>
            <ul
              className={`flex w-max gap-5 px-6 py-4 motion-safe:animate-[about-row_70s_linear_infinite] group-hover/row:[animation-play-state:paused] ${
                paused ? "[animation-play-state:paused]" : ""
              }`}
            >
              {row.map((src, i) => (
                <li
                  key={`${src}-${i}`}
                  aria-hidden={i >= ABOUT_ROW.length}
                  className={`group w-36 shrink-0 rounded-xl bg-bg p-1.5 shadow-[0_4px_14px_rgba(2,64,89,0.1)] ring-1 ring-primary/5 transition-[rotate,translate,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rotate-0 hover:-translate-y-1.5 hover:shadow-[0_10px_24px_rgba(2,64,89,0.16)] md:w-40 ${TILT[i % TILT.length]}`}
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
                    <Image src={src} alt="" fill sizes="200px" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  </div>
                  <p className={`${montserrat.className} flex items-center justify-between px-1 pb-0.5 pt-1.5 text-xs font-bold uppercase text-primary`}>
                    {VALUES[i % VALUES.length]}
                    <span aria-hidden className={`size-3.5 rounded-sm ${TAG_COLOR[i % TAG_COLOR.length]}`} />
                  </p>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              aria-label={paused ? "Reanudar las fotos" : "Pausar las fotos"}
              className="mx-auto mt-1 flex size-10 cursor-pointer items-center justify-center rounded-full bg-primary text-text-inverse transition-transform hover:scale-105 active:scale-95 motion-reduce:hidden"
            >
              {paused ? <PlayIcon className="size-5" /> : <PauseIcon className="size-5" />}
            </button>
          </div>
        </div>
      </section>

      <section aria-labelledby="pilares-title" className={`${CURVED_TOP} bg-bg px-4 ${SECTION_TOP} md:px-8 ${UNDER_CURVE}`}>
        <WaveEdge className="text-bg" flip />
        <div className="relative mx-auto max-w-5xl">
          <h2 id="pilares-title" className={`${kalam.className} mb-6 text-center text-3xl font-bold text-primary md:text-4xl`}>
            {PILLARS_TITLE}
          </h2>

          {/* Los cuatro pilares a la vista, de izquierda a derecha. */}
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((item, i) => {
              const meta = PILLAR_META[item.title];
              return (
                <li
                  key={item.title}
                  className={`group flex flex-col overflow-hidden rounded-2xl ${CREAM} shadow-[0_10px_24px_rgba(0,0,0,0.18)] transition-[rotate,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:rotate-0 ${
                    i % 2 ? "lg:rotate-1" : "lg:-rotate-1"
                  }`}
                >
                  <div className="relative aspect-[16/10]">
                    <Image src={meta.photo} alt="" fill sizes="(min-width: 1024px) 240px, (min-width: 640px) 45vw, 90vw" className="object-cover" />
                    <span className={`absolute -bottom-5 left-4 flex size-10 items-center justify-center rounded-full ring-4 ring-[#fff8ea] ${meta.color}`}>
                      <Image src={item.icon} alt="" width={20} height={20} />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col items-start gap-2 p-4 pt-7">
                    <h3 className={`${kalam.className} text-xl font-bold leading-tight text-primary`}>{item.title}</h3>
                    <p className="text-sm leading-relaxed text-text">{item.description}</p>
                    <Link
                      href={meta.href}
                      className="group/link mt-auto inline-flex items-center gap-1.5 pt-1 text-sm font-bold text-primary"
                    >
                      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover/link:bg-[length:100%_2px]">
                        Ver más
                      </span>
                      <ArrowRightIcon className="size-4 transition-transform group-hover/link:translate-x-0.5" aria-hidden />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
