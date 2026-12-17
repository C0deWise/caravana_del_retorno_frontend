import { youngSerif } from "../../config/fonts.config";

/** Colores de los letreros: los de las carrozas del Retorno. */
const TONES = {
  orange: { board: "#f28f38", text: "text-[#01222f]" },
  green: { board: "#038c4a", text: "text-text-inverse" },
  yellow: { board: "#ffb900", text: "text-[#01222f]" },
  red: { board: "#b01722", text: "text-text-inverse" },
  blue: { board: "#024059", text: "text-text-inverse" },
} as const;

export type SignTone = keyof typeof TONES;

/** Cinta con cola de golondrina, cortada a gubia, y sus marcas de talla en las puntas. */
const BOARD = "M2 3L101 0L198 1L190 25L198.500 48L99 50L1.500 49L9 26Z";
const CUTS = "M13 12L21 13M15 25L24 25M13 38L21 37M187 12L179 13M185 25L176 25M187 38L179 37";

/**
 * Letrero de cinta, como los que llevan las carrozas del Retorno con el nombre
 * de cada colonia: una sola plancha de color con su borde tallado, igual que las
 * estampas. Se mece una vez cuando la chiva llega a su parada (`data-reached` en
 * un ancestro `group/stop`).
 */
export default function RoadSign({
  tone,
  className = "",
  children,
}: {
  tone: SignTone;
  className?: string;
  children: string;
}) {
  const { board, text } = TONES[tone];
  return (
    <p
      className={`${youngSerif.className} relative w-fit origin-top-left -rotate-1 px-[2em] pb-[0.55em] pt-[0.5em] text-xl leading-none motion-safe:group-data-[reached]/stop:animate-[sign-swing_1.1s_ease-out] md:text-2xl ${text} ${className}`}
    >
      <svg aria-hidden viewBox="0 0 200 50" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
        <path d={BOARD} fill={board} stroke="#fdf5e4" strokeWidth="5" strokeLinejoin="round" paintOrder="stroke" vectorEffect="non-scaling-stroke" />
        <path d={CUTS} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.55" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="relative">{children}</span>
    </p>
  );
}
