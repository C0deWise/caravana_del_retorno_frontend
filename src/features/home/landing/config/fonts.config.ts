import { Kalam, Montserrat, Yesteryear, Young_Serif } from "next/font/google";

/**
 * Tipografías de acento definidas en el prototipo de Figma.
 * Se cargan solo para la landing (no se tocan las fuentes globales del layout raíz).
 *  - Montserrat: rótulo "FLORENCIA, CAUCA" y contador del carrusel.
 *  - Kalam: títulos manuscritos de las secciones.
 *  - Young Serif: lema de la portada y "¿Quiénes somos?".
 *  - Yesteryear: el nombre del pueblo impreso en la foto de la postal.
 *  - Kalam normal (`handwriting`): la carta escrita a mano detrás de la postal.
 */
/** Tamaño de todos los títulos de sección: uno solo, para que ninguno grite más que otro. */
export const SECTION_TITLE =
  "text-[calc(clamp(1.9rem,2.9vw,2.625rem)*var(--font-scale))] leading-[1.06] tracking-[-0.015em]";

export const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

export const youngSerif = Young_Serif({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const kalam = Kalam({
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

export const handwriting = Kalam({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const postcardScript = Yesteryear({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});
