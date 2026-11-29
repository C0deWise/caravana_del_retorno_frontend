/**
 * Borde superior en olas de una sección de color: tres olas curvas que se
 * superponen (dos translúcidas detrás y una sólida delante), como olas de mar.
 *
 * Se ubica justo encima de la sección (dentro del espacio inferior de la
 * anterior) y toma el color con `text-*` (se pinta con `currentColor`).
 * `flip` la refleja de lado para que no se repita igual en toda la página.
 */

/** Olas en un lienzo de 1440 × 160 (se estira al ancho). De atrás hacia adelante. */
const WAVES = [
  { d: "M0 62C220 6 430 8 700 58S1180 128 1440 40V160H0Z", opacity: 0.25 },
  { d: "M0 96C180 52 400 34 640 74S1090 142 1440 72V160H0Z", opacity: 0.5 },
  { d: "M0 122C260 86 520 78 790 108S1230 150 1440 106V160H0Z", opacity: 1 },
];

export default function WaveEdge({ className, flip = false }: { className: string; flip?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 160"
      preserveAspectRatio="none"
      // 1px de solape para que no quede una línea entre las olas y la sección.
      className={`pointer-events-none absolute inset-x-0 bottom-[calc(100%-1px)] h-16 w-full md:h-28 ${flip ? "-scale-x-100" : ""} ${className}`}
    >
      {WAVES.map((wave) => (
        <path key={wave.d} d={wave.d} fill="currentColor" fillOpacity={wave.opacity} />
      ))}
    </svg>
  );
}
