import { Kalam, Montserrat, Young_Serif } from "next/font/google";

/**
 * Tipografías de acento definidas en el prototipo de Figma.
 * Se cargan solo para la landing (no se tocan las fuentes globales del layout raíz).
 *  - Montserrat: rótulo "FLORENCIA, CAUCA" y contador del carrusel.
 *  - Kalam: títulos manuscritos de las secciones.
 *  - Young Serif: lema de la portada y "¿Quiénes somos?".
 */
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
