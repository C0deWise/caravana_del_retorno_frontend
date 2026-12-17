"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid";
import { kalam } from "../config/fonts.config";
import { SONG_TRACKS, SONGS_WITHOUT_VIDEO } from "../config/landing.config";

const COUNT = SONG_TRACKS.length;
/** Grados que ocupa cada canción en el disco. */
const STEP = 360 / COUNT;
/** Por debajo de este giro (en grados) un arrastre cuenta como clic. */
const DRAG_THRESHOLD = 4;

/** Ángulo del puntero respecto al centro del disco, en grados (0 = arriba). */
function pointerAngle(event: { clientX: number; clientY: number }, el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  return (Math.atan2(event.clientY - cy, event.clientX - cx) * 180) / Math.PI + 90;
}

/** Diferencia angular más corta (entre -180 y 180). */
function shortest(delta: number) {
  return ((((delta + 180) % 360) + 360) % 360) - 180;
}

/** Índice de la canción que queda arriba (bajo la aguja) para una rotación. */
function indexFor(rotation: number) {
  return ((Math.round(-rotation / STEP) % COUNT) + COUNT) % COUNT;
}

/**
 * Disco de vinilo con las canciones del regreso. La mitad de arriba asoma
 * desde el borde inferior de la sección; la canción que queda bajo la aguja
 * se reproduce en grande, con su título y una descripción.
 *
 * Se gira arrastrando (mouse o dedo), tocando el nombre de una canción, con
 * los botones o con las flechas del teclado. Al soltar, el disco se acomoda
 * en la canción más cercana. Con "movimiento reducido" no hay animaciones.
 */
export default function SongVinyl() {
  const discRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ startAngle: number; startRotation: number; moved: boolean } | null>(null);
  /** Evita que soltar un arrastre encima de un nombre cuente como clic. */
  const justDragged = useRef(false);
  const [rotation, setRotation] = useState(0);
  const [dragging, setDragging] = useState(false);
  const active = indexFor(rotation);
  const track = SONG_TRACKS[active];

  /** Gira por el camino más corto hasta dejar la canción `i` bajo la aguja. */
  const goTo = useCallback((i: number) => {
    setRotation((r) => r + shortest(-i * STEP - r));
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => setRotation((r) => Math.round(r / STEP) * STEP - dir * STEP),
    [],
  );

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!discRef.current || event.button !== 0) return;
    drag.current = { startAngle: pointerAngle(event, discRef.current), startRotation: rotation, moved: false };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || !discRef.current) return;
    const delta = shortest(pointerAngle(event, discRef.current) - d.startAngle);
    if (!d.moved && Math.abs(delta) < DRAG_THRESHOLD) return;
    if (!d.moved) {
      d.moved = true;
      setDragging(true);
      discRef.current.setPointerCapture(event.pointerId);
    }
    setRotation(d.startRotation + delta);
  };

  const endDrag = () => {
    const d = drag.current;
    drag.current = null;
    if (d?.moved) {
      justDragged.current = true;
      setTimeout(() => {
        justDragged.current = false;
      }, 0);
      setDragging(false);
      setRotation((r) => Math.round(r / STEP) * STEP);
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      step(1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      step(-1);
    }
  };

  // Si se suelta el puntero fuera de la ventana, termina el arrastre igual.
  useEffect(() => {
    const cancel = () => endDrag();
    window.addEventListener("blur", cancel);
    return () => window.removeEventListener("blur", cancel);
  });

  return (
    <div className="flex w-full flex-col items-center gap-8">
      <style>{
        "@keyframes vinyl-spin{to{transform:rotate(360deg)}}" +
        "@keyframes vinyl-in{from{opacity:0;transform:translateY(12px) scale(.98)}to{opacity:1;transform:none}}"
      }</style>

      {/* Canción seleccionada, en grande. */}
      <div
        key={track.youtubeId}
        className="grid w-full max-w-5xl items-center gap-6 text-left motion-safe:animate-[vinyl-in_.5s_ease-out] lg:grid-cols-[1.6fr_1fr]"
      >
        <div className="aspect-video w-full overflow-hidden rounded-[1.75rem] shadow-2xl ring-1 ring-text-inverse/15">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${track.youtubeId}?rel=0`}
            title={`${track.title}, de ${track.artist}`}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="size-full border-0"
          />
        </div>
        <div className="flex flex-col gap-3" aria-live="polite">
          <p className="text-xs font-bold uppercase tracking-[0.18em]" style={{ color: track.color }}>
            Canción {active + 1} de {COUNT}
          </p>
          <h3 className={`${kalam.className} text-3xl font-bold leading-tight md:text-4xl`}>{track.title}</h3>
          <p className="font-semibold text-text-inverse/85">{track.artist}</p>
          <p className="leading-relaxed text-text-inverse/85">{track.description}</p>
        </div>
      </div>

      {/* Controles. */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Canción anterior"
          className="flex size-11 items-center justify-center rounded-full bg-text-inverse/10 ring-1 ring-text-inverse/25 transition-colors hover:bg-text-inverse/20"
        >
          <ChevronLeftIcon className="size-5" aria-hidden />
        </button>
        <p className="text-sm text-text-inverse/80">Gira el disco para cambiar de canción</p>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Canción siguiente"
          className="flex size-11 items-center justify-center rounded-full bg-text-inverse/10 ring-1 ring-text-inverse/25 transition-colors hover:bg-text-inverse/20"
        >
          <ChevronRightIcon className="size-5" aria-hidden />
        </button>
      </div>

      {SONGS_WITHOUT_VIDEO.length > 0 && (
        <p className="-mt-4 text-xs text-text-inverse/70">
          También: {SONGS_WITHOUT_VIDEO.map((s) => `${s.title} · ${s.artist}`).join(", ")}
        </p>
      )}

      {/* Mitad superior del disco, asomando desde abajo. */}
      <div className="relative -mb-px w-[min(92vw,44rem)]" style={{ height: "calc(min(92vw, 44rem) / 2)" }}>
        {/* Aguja: marca la canción que suena. */}
        <span
          aria-hidden
          className="absolute left-1/2 top-0 z-20 h-8 w-1.5 -translate-x-1/2 -translate-y-3 rounded-full shadow-lg"
          style={{ backgroundColor: track.color }}
        />
        <div className="absolute inset-x-0 top-0 overflow-hidden" style={{ height: "100%" }}>
          <div
            ref={discRef}
            role="group"
            aria-roledescription="disco de vinilo"
            aria-label={`Disco de canciones. Suena: ${track.title}. Usa las flechas para girarlo.`}
            tabIndex={0}
            onKeyDown={onKeyDown}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            className={`relative aspect-square w-full touch-none select-none rounded-full outline-none focus-visible:ring-4 focus-visible:ring-accent-yellow ${
              dragging ? "cursor-grabbing" : "cursor-grab"
            }`}
            style={{
              transform: `rotate(${rotation}deg)`,
              transition: dragging ? "none" : "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {/* Surcos del vinilo y brillo. */}
            <div
              aria-hidden
              className="absolute inset-0 rounded-full shadow-[0_-20px_60px_rgba(0,0,0,0.45)]"
              style={{
                background:
                  "repeating-radial-gradient(circle at center, #111 0 2px, #1b1b1b 2px 4px), #111",
              }}
            />
            <div
              aria-hidden
              className="absolute inset-0 rounded-full opacity-60 motion-safe:animate-[vinyl-spin_6s_linear_infinite]"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent 0deg, rgba(255,255,255,0.14) 25deg, transparent 60deg, transparent 180deg, rgba(255,255,255,0.1) 205deg, transparent 240deg)",
              }}
            />

            {/* Nombres de las canciones alrededor del disco. */}
            {SONG_TRACKS.map((song, i) => (
              <div
                key={song.youtubeId}
                className="pointer-events-none absolute inset-0"
                style={{ transform: `rotate(${i * STEP}deg)` }}
              >
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={() => {
                    if (!justDragged.current) goTo(i);
                  }}
                  className={`pointer-events-auto absolute left-1/2 top-[6%] max-w-[30%] -translate-x-1/2 truncate rounded-full px-3 py-1 text-[11px] font-bold transition-colors md:text-xs ${
                    i === active ? "text-primary" : "bg-white/10 text-white/80 hover:bg-white/20"
                  }`}
                  style={i === active ? { backgroundColor: song.color } : undefined}
                  aria-label={`Escuchar ${song.title}`}
                >
                  {song.title}
                </button>
              </div>
            ))}

            {/* Etiqueta central. */}
            <div
              aria-hidden
              className="absolute left-1/2 top-1/2 flex size-[34%] items-center justify-center rounded-full text-center shadow-inner transition-colors duration-500"
              style={{ backgroundColor: track.color, transform: `translate(-50%, -50%) rotate(${-rotation}deg)` }}
            >
              <span className={`${kalam.className} px-4 text-sm font-bold leading-tight text-primary md:text-lg`}>
                {track.title}
              </span>
              <span className="absolute size-3 rounded-full bg-primary" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
