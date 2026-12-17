"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";

/**
 * Lugar de cada foto según el espacio (ver la variante `wide` en globals.css):
 *  - `wide`: a los lados del logo. Centro (x, y) en % de la portada y ancho.
 *  - `tablet`: encima o debajo del contenido (`side`). Centro x en %, separación
 *    con el contenido en px y ancho en vw.
 *  - `phone`: solo tres, encima del contenido. Centro x en %, separación y ancho
 *    en CSS, porque crecen con el alto de la pantalla para llenar el espacio.
 * En los dos últimos se miden desde el contenido, así nunca lo tapan.
 * Sin `phone` o sin `side`, la foto no sale en ese acomodo. El orden es el de caída: las últimas
 * quedan encima.
 */
interface Memory {
  photo: number;
  ratio: string;
  tilt: number;
  wide: [x: number, y: number, width: number];
  side?: "top" | "bottom";
  phone?: [x: number, gap: string, width: string];
  tablet?: [x: number, gap: number, vw: number];
}

/** En celular, las fotos de los lados suben si la pantalla es alta. */
const PHONE_SIDE_GAP = "clamp(12vw, (100svh - 40rem) * 0.55, 28vw)";

const MEMORIES: readonly Memory[] = [
  { photo: 2, ratio: "1170/747", tilt: -3, wide: [11, 15, 27], side: "top", phone: [11, PHONE_SIDE_GAP, "52vw"], tablet: [15, 64, 46] },
  { photo: 14, ratio: "687/490", tilt: 2.5, wide: [84, 14, 20], side: "top", phone: [89, PHONE_SIDE_GAP, "52vw"], tablet: [86, 44, 46] },
  { photo: 1, ratio: "1170/725", tilt: 2, wide: [4, 66, 23], side: "bottom", tablet: [14, 56, 46] },
  { photo: 7, ratio: "1170/864", tilt: 3.5, wide: [93, 39, 19] },
  { photo: 11, ratio: "795/600", tilt: 3, wide: [18, 45, 19], side: "top", phone: [50, "5vw", "clamp(52vw, 27svh, 58vw)"], tablet: [50, 20, 42] },
  { photo: 12, ratio: "1047/560", tilt: -2.5, wide: [85, 66, 27], side: "bottom", tablet: [87, 44, 46] },
  { photo: 6, ratio: "1170/863", tilt: -4, wide: [17, 88, 17], side: "bottom", tablet: [50, 22, 42] },
  { photo: 15, ratio: "690/600", tilt: 4, wide: [95, 92, 17] },
];

/** Bordes cortados a gubia, como las estampas de la página: ninguno queda recto. */
const CUTS = [
  "polygon(0.6% 1.4%,17% 0,38% 1%,61% 0.2%,83% 1.2%,99.6% 0.4%,99% 24%,100% 51%,99.2% 76%,99.8% 99%,79% 98.8%,55% 100%,31% 99%,12% 99.8%,0.2% 98.8%,0.9% 70%,0 43%,0.8% 19%)",
  "polygon(0 0.6%,22% 1.2%,47% 0,70% 1.1%,100% 0,99.3% 30%,99.9% 58%,99% 83%,99.7% 99.8%,74% 99%,49% 99.9%,26% 98.9%,0.7% 99.6%,0 72%,0.9% 48%,0.2% 25%)",
  "polygon(0.8% 0,29% 1%,52% 0.3%,77% 1.3%,99.2% 0.7%,100% 21%,99.1% 47%,99.9% 74%,99.2% 98.9%,85% 99.9%,62% 99%,40% 99.8%,18% 98.9%,0 100%,0.7% 79%,0 55%,0.8% 28%)",
] as const;

/** Cambios de acomodo: al cruzarlos, el álbum vuelve a caer completo. */
const LAYOUT_QUERIES = ["(min-width: 768px)", "(min-width: 1024px), (min-width: 768px) and (orientation: landscape)"];

/** Tiempo entre una foto y la siguiente, y cuándo todas pasan a blanco y negro. */
const STAGGER_MS = 90;
const FADE_AT_MS = 1700;

/** Cada cuánto un recuerdo se enciende solo, y el salto para alternar de lado. */
const GLOW_MS = 2800;
const GLOW_STEP = 3;

/** Celebración: tiempo entre fotos y pausa con todas a color antes del gris. */
const PARTY_STEP_MS = 260;
const PARTY_HOLD_MS = 1300;
const CONFETTI_COLORS = ["#f28f38", "#038c4a", "#ffb900", "#ec1e25", "#024059"];
const CONFETTI_PIECES = 18;

/** Confeti de una foto: sale de su centro (x, y), en px dentro del álbum. */
interface Burst {
  id: string;
  x: number;
  y: number;
  pieces: CSSProperties[];
}

/** Ráfaga que sale del centro de una foto hacia todos lados y luego cae. */
function burst(): CSSProperties[] {
  return Array.from({ length: CONFETTI_PIECES }, (_, i) => {
    const angle = (Math.PI * 2 * i) / CONFETTI_PIECES + Math.random() * 0.5;
    const distance = 90 + Math.random() * 130;
    return {
      "--cx": `${Math.cos(angle) * distance}px`,
      "--cy": `${Math.sin(angle) * distance - 40}px`,
      "--cr": `${Math.random() * 720 - 360}deg`,
      backgroundColor: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    } as CSSProperties;
  });
}

/** La caída ya se vio: al volver al inicio sin recargar, el álbum sale armado. */
let alreadyDropped = false;

/**
 * Álbum de la portada: las fotos caen una a una a color, arman el collage
 * alrededor del logo y se vuelven recuerdos impresos a una sola tinta azul. Cada una
 * recobra el color y se endereza al pasar el cursor o tocarla. Además, de a
 * una, se encienden solas (se detiene fuera de pantalla).
 *
 * Cada vez que `party` aumenta, las fotos visibles estallan en confeti y se
 * colorean en orden, girando alrededor del logo; con todas a color, el álbum
 * vuelve al blanco y negro. Si aumenta a mitad de camino, empieza de nuevo.
 *
 * Con movimiento reducido el collage aparece armado y no hay confeti. Es
 * decorativo: no recibe foco.
 */
export default function HeroMemories({ party }: { party: number }) {
  const [drop, setDrop] = useState(() => !alreadyDropped);
  const [layout, setLayout] = useState(0);
  const [touched, setTouched] = useState<number | null>(null);
  const [glow, setGlow] = useState(-1);
  /** Fotos ya coloreadas por la celebración; `null` si no hay ninguna en curso. */
  const [colored, setColored] = useState<number[] | null>(null);
  const [confetti, setConfetti] = useState<Burst[]>([]);
  const reduce = useReducedMotion();
  const album = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      alreadyDropped = true;
    }, FADE_AT_MS);
    return () => window.clearTimeout(timer);
  }, []);

  // Al cambiar de acomodo (girar el celular, agrandar la ventana) caen todas.
  useEffect(() => {
    const queries = LAYOUT_QUERIES.map((q) => window.matchMedia(q));
    const restart = () => {
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [];
      setColored(null);
      setConfetti([]);
      setTouched(null);
      setGlow(-1);
      setDrop(true);
      setLayout((n) => n + 1);
    };
    queries.forEach((q) => q.addEventListener("change", restart));
    return () => queries.forEach((q) => q.removeEventListener("change", restart));
  }, []);

  useEffect(() => {
    if (reduce || !album.current) return;
    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (!entry.isIntersecting) return;
      timer = window.setInterval(() => setGlow((g) => (g + GLOW_STEP) % MEMORIES.length), GLOW_MS);
    });
    observer.observe(album.current);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [reduce, layout]);

  useEffect(() => {
    if (!party || !album.current) return;
    // Cada toque corta la celebración en curso y empieza otra desde cero.
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    const center = album.current.getBoundingClientRect();
    const cx = center.left + center.width / 2;
    const cy = center.top + center.height / 2;
    // Las que quedan detrás del header no cuentan.
    const header = (album.current.closest("section")?.getBoundingClientRect().top ?? 0) + 60;
    // Orden: en el sentido del reloj, desde la izquierda del logo.
    const order = [...album.current.querySelectorAll<HTMLElement>("[data-memory]")]
      .map((el) => ({ index: Number(el.dataset.memory), box: el.getBoundingClientRect() }))
      .filter(({ box }) => box.width > 0 && box.bottom > header)
      .map(({ index, box }) => {
        const x = box.left + box.width / 2;
        const y = box.top + box.height / 2;
        return { index, x: x - center.left, y: y - center.top, angle: Math.atan2(y - cy, x - cx) };
      })
      .sort((a, b) => a.angle - b.angle);

    const later = (run: () => void, ms: number) => timers.current.push(window.setTimeout(run, ms));
    later(() => {
      setColored([]);
      setConfetti([]);
    }, 0);
    order.forEach(({ index, x, y }, n) =>
      later(() => {
        setColored((list) => [...(list ?? []), index]);
        if (!reduce) setConfetti((all) => [...all, { id: `${party}-${index}`, x, y, pieces: burst() }]);
      }, n * PARTY_STEP_MS),
    );
    later(() => {
      timers.current = [];
      setColored(null);
      setConfetti([]);
    }, order.length * PARTY_STEP_MS + PARTY_HOLD_MS);
  }, [party, reduce]);

  useEffect(
    () => () => {
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [];
    },
    [],
  );

  return (
    <div key={layout} ref={album} aria-hidden className="absolute inset-0">
      <style>{`
        @keyframes memory-drop{0%{opacity:0;transform:translateY(-55vh) rotate(var(--spin)) scale(1.5)}25%{opacity:1}72%{transform:translateY(0) rotate(0deg) scale(1)}84%{transform:rotate(1.2deg) scale(1.025)}100%{transform:none}}
        @keyframes memory-fade{from{filter:grayscale(0)}to{filter:grayscale(1)}}
        @keyframes memory-ink{from{opacity:0}}
        @keyframes memory-confetti{0%{opacity:1;transform:scale(0.5)}45%{opacity:1;transform:translate(var(--cx),var(--cy)) rotate(calc(var(--cr)*0.6))}100%{opacity:0;transform:translate(calc(var(--cx)*1.1),calc(var(--cy) + 110px)) rotate(var(--cr))}}
      `}</style>
      {MEMORIES.map(({ photo, ratio, tilt, wide, side, phone, tablet }, i) => {
        const lit = touched === photo || (colored ? colored.includes(i) : glow === i);
        const pace = colored && !lit ? "duration-200" : "duration-700";
        return (
          <div
            key={photo}
            data-memory={i}
            onPointerDown={(e) => e.pointerType !== "mouse" && setTouched(touched === photo ? null : photo)}
            style={
              {
                "--x": `${wide[0]}%`,
                "--y": `${wide[1]}%`,
                "--w": wide[2],
                "--px": `${phone?.[0] ?? 0}%`,
                "--pg": phone?.[1] ?? "0px",
                "--pw": phone?.[2] ?? "0px",
                "--tx": `${tablet?.[0] ?? 0}%`,
                "--tg": `${tablet?.[1] ?? 0}px`,
                "--tw": `${tablet?.[2] ?? 0}vw`,
                "--spin": `${tilt * -5}deg`,
                "--tilt": `${tilt}deg`,
              } as CSSProperties
            }
            className={`group pointer-events-auto absolute left-[var(--px)] w-[var(--pw)] -translate-x-1/2 transition-[rotate,scale] duration-500 ease-out hover:z-[1] hover:scale-105 hover:[rotate:0deg] md:left-[var(--tx)] md:w-[var(--tw)] wide:bottom-auto wide:left-[var(--x)] wide:top-[var(--y)] wide:w-[calc(var(--w)*min(max(1vw,1.6svh),1.18vw))] wide:-translate-y-1/2 ${
              side === "top"
                ? "bottom-[calc(100%+var(--pg))] md:bottom-[calc(100%+var(--tg))]"
                : side === "bottom"
                  ? "hidden md:block md:top-[calc(100%+var(--tg))]"
                  : "hidden wide:block"
            } ${touched === photo ? "z-[1] scale-105 [rotate:0deg]" : "[rotate:var(--tilt)]"}`}
          >
            <div
              className={`bg-[#fdf5e4] p-[3px] md:p-1 ${drop ? "motion-safe:animate-[memory-drop_0.75s_cubic-bezier(0.3,0.7,0.3,1)_backwards]" : ""}`}
              style={{ animationDelay: `${i * STAGGER_MS}ms`, clipPath: CUTS[i % 3] }}
            >
              <div className="relative isolate overflow-hidden bg-bg-separator" style={{ aspectRatio: ratio, clipPath: CUTS[(i + 1) % 3] }}>
                <Image
                  src={`/fotos/foto-retorno-${String(photo).padStart(2, "0")}.jpeg`}
                  alt=""
                  fill
                  loading={phone ? "eager" : "lazy"}
                  draggable={false}
                  sizes="(min-width: 1024px) 32vw, (min-width: 768px) 46vw, 58vw"
                  className={`object-cover transition-[filter] ${pace} group-hover:grayscale-0 ${lit ? "grayscale-0" : "grayscale"} ${drop ? "motion-safe:animate-[memory-fade_1s_ease-in-out_backwards]" : ""}`}
                  style={{ animationDelay: `${FADE_AT_MS}ms` }}
                />
                {/* Una sola tinta: los negros pasan a azul y los blancos, a papel. */}
                {["bg-primary mix-blend-lighten", "bg-[#fdf5e4] mix-blend-multiply"].map((ink) => (
                  <span
                    key={ink}
                    className={`absolute inset-0 transition-opacity ${pace} group-hover:opacity-0 ${ink} ${lit ? "opacity-0" : ""} ${drop ? "motion-safe:animate-[memory-ink_1s_ease-in-out_backwards]" : ""}`}
                    style={{ animationDelay: `${FADE_AT_MS}ms` }}
                  />
                ))}
              </div>
            </div>
          </div>
        );
      })}
      {/* Capa propia: el confeti pasa por encima sin traer ninguna foto al frente. */}
      {confetti.map(({ id, x, y, pieces }) => (
        <span key={id} className="pointer-events-none absolute z-[2]" style={{ left: x, top: y }}>
          {pieces.map((style, n) => (
            <span
              key={n}
              style={style}
              className={`absolute block animate-[memory-confetti_1.3s_cubic-bezier(0.15,0.7,0.4,1)_forwards] ${n % 3 === 0 ? "size-2.5 rounded-full" : "h-3.5 w-2 rounded-[2px]"}`}
            />
          ))}
        </span>
      ))}
    </div>
  );
}
