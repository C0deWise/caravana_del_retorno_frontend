import { youngSerif } from "../../config/fonts.config";

/**
 * Vehículos de la caravana, de frente (la carretera baja hacia quien mira).
 * Estampas de `public/home/viaje`, decorativos: quien los usa los oculta
 * a los lectores de pantalla.
 */
const drawing = (name: string) => `/home/viaje/${name}.svg`;

/**
 * Chiva cargada de bultos. El letrero dice a dónde va: `going` en el viaje de
 * ida y `leaving` cuando sale del pueblo (`data-leaving` en la escena).
 */
export function Chiva({ going, leaving }: { going: string; leaving: string }) {
  const board = "transition-opacity duration-300";
  return (
    <svg viewBox="-26 0 202 186" className="block w-full overflow-visible">
      <image href={drawing("chiva")} x="-26" y="0" width="202" height="186" />
      <g className={youngSerif.className} fontSize="15" textAnchor="middle" fill="#024059">
        <text x="75" y="71" textLength="86" lengthAdjust="spacingAndGlyphs" className={`${board} group-data-[leaving]/scene:opacity-0`}>
          {going}
        </text>
        <text x="75" y="71" className={`${board} opacity-0 group-data-[leaving]/scene:opacity-100`}>
          {leaving}
        </text>
      </g>
    </svg>
  );
}

/** La misma chiva de lado, para el tramo en que la carretera va a lo ancho. */
export function ChivaSide() {
  return (
    <svg viewBox="-8 -186 352 192" className="block w-full overflow-visible">
      <image href={drawing("chiva-lado")} x="-8" y="-186" width="352" height="192" />
    </svg>
  );
}

/** Campero con maletas, que se une en Popayán. */
export function Campero() {
  return (
    <svg viewBox="0 0 110 124" className="block w-full overflow-visible">
      <image href={drawing("campero")} width="110" height="124" />
    </svg>
  );
}

/** Moto con casco y ruana. */
export function Moto() {
  return (
    <svg viewBox="0 0 74 116" className="block w-full overflow-visible">
      <image href={drawing("moto")} width="74" height="116" />
    </svg>
  );
}
