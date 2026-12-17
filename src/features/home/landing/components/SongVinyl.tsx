"use client";

import { useCallback, useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import Image from "next/image";
import { PlayIcon } from "@heroicons/react/24/solid";
import { youngSerif } from "../config/fonts.config";
import { SONG_PLAYER_COPY, SONG_TRACKS } from "../config/landing.config";
import { useYouTubePlayback, YOUTUBE_ORIGIN } from "../hooks/useYouTubePlayback";

const COUNT = SONG_TRACKS.length;
/** Grados que hay que girar el disco para pasar a la canción de al lado. */
const STEP = 360 / COUNT;
/** Por debajo de este giro (en grados) un arrastre cuenta como toque. */
const DRAG_THRESHOLD = 4;
/** Ángulo del brazo al empezar y al terminar la canción (en reposo es 0). */
const ARM_START = 16;
const ARM_END = 42;

const FOCUS = "focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-accent-yellow";
const wrap = (i: number) => ((i % COUNT) + COUNT) % COUNT;

/** Ángulo del puntero respecto al centro del disco, en grados. */
function pointerAngle(event: { clientX: number; clientY: number }, el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  const dy = event.clientY - (rect.top + rect.height / 2);
  const dx = event.clientX - (rect.left + rect.width / 2);
  return (Math.atan2(dy, dx) * 180) / Math.PI;
}

/** Diferencia angular más corta (entre -180 y 180). */
const shortest = (delta: number) => ((((delta + 180) % 360) + 360) % 360) - 180;

interface Drag {
  last: number;
  turned: number;
  from: number;
  moved: boolean;
}

/**
 * Tocadiscos con las canciones del regreso, tallado como las demás
 * estampas de la página (dibujos en `public/home/disco`).
 *
 * - Se elige una carátula y se toca "Poner el disco": solo entonces carga YouTube.
 * - El disco gira mientras suena y el brazo avanza con la canción.
 * - El disco se puede girar con mouse o dedo para cambiar de canción, y tocar
 *   para pausar. Es un atajo: con teclado todo se hace desde las carátulas y
 *   el video, por eso el tocadiscos se oculta a los lectores de pantalla.
 */
export default function SongVinyl() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const discRef = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);
  const focusVideo = useRef(false);
  const [active, setActive] = useState(0);
  /** Canción por la que va pasando el giro; se pone solo al soltar. */
  const [preview, setPreview] = useState<number | null>(null);
  const [rotation, setRotation] = useState(0);
  /** Cambia con cada disco nuevo, para animar cómo se pone. */
  const [swap, setSwap] = useState(0);

  const onProgress = useCallback((progress: number) => {
    sceneRef.current?.style.setProperty("--arm", `${ARM_START + (ARM_END - ARM_START) * progress}deg`);
  }, []);
  const { frameRef, status, load, toggle, onFrameLoad } = useYouTubePlayback(onProgress);

  const loaded = status !== "idle";
  const needleDown = status === "playing" || status === "paused";
  const shown = preview ?? active;
  const track = SONG_TRACKS[shown];

  /** Cambia de canción; si ya había una sonando, la nueva sigue sonando. */
  const choose = (i: number) => {
    if (i === active) return;
    setActive(i);
    load(status === "playing");
  };

  const pickSleeve = (i: number) => {
    if (i === active) return;
    setSwap((n) => n + 1);
    setRotation(0);
    choose(i);
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!discRef.current || event.button !== 0) return;
    drag.current = { last: pointerAngle(event, discRef.current), turned: 0, from: rotation, moved: false };
    discRef.current.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || !discRef.current) return;
    const angle = pointerAngle(event, discRef.current);
    d.turned += shortest(angle - d.last);
    d.last = angle;
    if (!d.moved && Math.abs(d.turned) < DRAG_THRESHOLD) return;
    d.moved = true;
    setRotation(d.from + d.turned);
    setPreview(wrap(active + Math.round(d.turned / STEP)));
  };

  /** `commit` es falso si el navegador cancela el gesto (p. ej. para bajar la página). */
  const endDrag = (commit: boolean) => {
    const d = drag.current;
    drag.current = null;
    setPreview(null);
    if (!d || !commit) return;
    if (d.moved) choose(wrap(active + Math.round(d.turned / STEP)));
    else if (loaded) toggle();
    else load(true);
  };

  return (
    <div className="grid gap-x-8 gap-y-7 [grid-template-areas:'video'_'info'_'list'_'disc'] md:grid-cols-2 md:items-center md:[grid-template-areas:'video_info'_'list_list'_'disc_disc'] lg:grid-cols-[18rem_28rem_minmax(0,1fr)] lg:[grid-template-areas:'disc_video_info'_'list_list_list']">
      <style>{
        "@keyframes vinyl-spin{to{transform:rotate(360deg)}}" +
        "@keyframes vinyl-drop{from{transform:translateY(70%) rotate(-50deg)}to{transform:none}}"
      }</style>

      {/* Carátula o, después de poner el disco, el video. */}
      <div className="relative aspect-video bg-[#fdf5e4] p-1.5 [grid-area:video]">
        {loaded ? (
          <iframe
            key={SONG_TRACKS[active].youtubeId}
            ref={frameRef}
            src={`${YOUTUBE_ORIGIN}/embed/${SONG_TRACKS[active].youtubeId}?autoplay=1&playsinline=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`}
            title={`${SONG_TRACKS[active].title}, de ${SONG_TRACKS[active].artist}`}
            onLoad={() => {
              onFrameLoad();
              if (focusVideo.current) frameRef.current?.focus({ preventScroll: true });
              focusVideo.current = false;
            }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="size-full border-0 bg-[#01222f]"
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              focusVideo.current = true;
              load(true);
            }}
            className={`group/play relative block size-full cursor-pointer overflow-hidden ${FOCUS}`}
          >
            <Image src={track.cover} alt="" fill unoptimized className="object-cover" />
            <span
              className={`${youngSerif.className} absolute bottom-3 left-3 inline-flex min-h-11 items-center gap-2 bg-[#fdf5e4] px-4 text-lg text-primary transition-colors group-hover/play:bg-accent-yellow`}
            >
              <PlayIcon className="size-5" aria-hidden />
              {SONG_PLAYER_COPY.play}
              <span className="sr-only">: {track.title}</span>
            </span>
          </button>
        )}
      </div>

      {/* Datos de la canción. */}
      <div aria-live="polite" className="[grid-area:info]">
        <p className="font-semibold text-accent-yellow">{SONG_PLAYER_COPY.counter(shown + 1, COUNT)}</p>
        <h3 className={`${youngSerif.className} mt-1.5 text-balance text-2xl leading-tight md:text-[1.75rem]`}>{track.title}</h3>
        <p className="mt-1 font-semibold">{track.artist}</p>
        <p className="mt-2 max-w-[46ch] text-pretty leading-relaxed text-text-inverse/90">{track.description}</p>
      </div>

      {/* Carátulas: en celular se deslizan de lado. El disco de la elegida ya está puesto. */}
      <div className="min-w-0 [grid-area:list]">
        <ul
          aria-label={SONG_PLAYER_COPY.listLabel}
          className="-mx-6 flex snap-x scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 pt-7 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-7 md:overflow-visible md:px-0"
        >
          {SONG_TRACKS.map((song, i) => {
            const selected = i === shown;
            return (
              <li key={song.youtubeId} className="w-[6.75rem] shrink-0 snap-start md:w-auto">
                <button
                  type="button"
                  onClick={() => pickSleeve(i)}
                  aria-current={i === active ? "true" : undefined}
                  className={`group/sleeve flex w-full cursor-pointer flex-col gap-2 rounded-sm text-left ${FOCUS}`}
                >
                  <span
                    className={`relative block aspect-square w-full transition-transform duration-300 motion-reduce:transition-none ${
                      selected ? "-rotate-3" : ""
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`absolute inset-x-[5%] top-[5%] aspect-square rounded-full border-2 border-[#bcd4dc]/60 bg-[#01222f] transition-transform duration-300 ease-out motion-reduce:transition-none ${
                        selected
                          ? "opacity-0"
                          : "group-hover/sleeve:-translate-y-[22%] group-focus-visible/sleeve:-translate-y-[22%]"
                      }`}
                    />
                    <span
                      className={`absolute inset-0 overflow-hidden border-[3px] ${
                        selected ? "border-accent-yellow" : "border-[#fdf5e4]"
                      }`}
                    >
                      <Image src={song.cover} alt="" fill sizes="140px" className="object-cover" />
                    </span>
                  </span>
                  <span className={`text-sm font-semibold leading-tight ${selected ? "text-accent-yellow" : ""}`}>
                    {song.title}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 text-base text-text-inverse/85">{SONG_PLAYER_COPY.hint}</p>
      </div>

      {/* Tocadiscos: lienzo de 760 × 720. */}
      <div
        ref={sceneRef}
        aria-hidden
        className="relative mx-auto aspect-[760/720] w-full max-w-[22rem] select-none [grid-area:disc]"
      >
        <Image src="/home/disco/tocadiscos.svg" alt="" fill sizes="352px" draggable={false} />

        <div
          ref={discRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={() => endDrag(true)}
          onPointerCancel={() => endDrag(false)}
          className="absolute left-[6.58%] top-[10%] aspect-square w-[78.95%] cursor-grab touch-pan-y rounded-full active:cursor-grabbing"
        >
          <div key={swap} className={`size-full ${swap > 0 ? "motion-safe:animate-[vinyl-drop_.6s_cubic-bezier(.22,1,.36,1)]" : ""}`}>
            <div className="size-full" style={{ transform: `rotate(${rotation}deg)` }}>
              <div
                className="relative size-full motion-safe:animate-[vinyl-spin_4s_linear_infinite]"
                style={{ animationPlayState: status === "playing" && preview === null ? "running" : "paused" }}
              >
                <Image src="/home/disco/disco.svg" alt="" fill sizes="280px" draggable={false} />
                <DiscLabel color={track.color} />
              </div>
            </div>
          </div>
        </div>

        <div
          className="pointer-events-none absolute inset-0 origin-[90.79%_12.5%] transition-transform duration-700 ease-in-out motion-reduce:transition-none"
          style={{ transform: needleDown ? `rotate(var(--arm, ${ARM_START}deg))` : "rotate(0deg)" } as CSSProperties}
        >
          <Image src="/home/disco/brazo.svg" alt="" fill sizes="352px" draggable={false} />
        </div>
      </div>
    </div>
  );
}

/** Etiqueta del centro, del color de la canción, con el nombre dando la vuelta. */
function DiscLabel({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 200 200" className="absolute left-[32.5%] top-[32.5%] size-[35%]">
      <circle cx="100" cy="100" r="98" fill={color} className="transition-[fill] duration-300" />
      <g fill="none" stroke="#01222f">
        <circle cx="100" cy="100" r="97" strokeWidth="3" />
        <circle cx="100.600" cy="99.500" r="56" strokeWidth="1.800" />
      </g>
      <path id="vinyl-label-ring" d="M100 170A70 70 0 1 1 100.100 170" fill="none" />
      <text fill="#01222f" className={youngSerif.className} fontSize="17">
        <textPath href="#vinyl-label-ring" textLength="432" lengthAdjust="spacing">
          {SONG_PLAYER_COPY.discLabel}
        </textPath>
      </text>
      <circle cx="100" cy="100" r="9" fill="#fdf5e4" stroke="#01222f" strokeWidth="3" />
    </svg>
  );
}
