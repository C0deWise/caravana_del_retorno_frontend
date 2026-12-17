import Link from "next/link";
import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/solid";
import FlorenciaMap, { MAPS_URL } from "@/components/common/FlorenciaMap";
import CroppedLogo, { LOGO_CROQUIS_FLORENCIA } from "@/components/common/CroppedLogo";
import SocialIcon from "@/components/common/SocialIcon";
import { homeNavItems } from "@/features/home/header/navbar/config/HomeNavItems";
import { NavItemType, type NavLinkItem } from "@/features/home/header/navbar/types/navbar.types";
import { youngSerif } from "@/features/home/landing/config/fonts.config";
import { PAPER_CUT } from "@/features/home/landing/config/print.config";
import TeamPostcard from "./TeamPostcard";
import TownSkyline from "./TownSkyline";

/** Los mismos enlaces del menú de arriba (sin el de iniciar sesión). */
const LINKS = homeNavItems.filter((item): item is NavLinkItem => item.type === NavItemType.LINK);

const HEADING = `${youngSerif.className} text-lg leading-tight text-accent-yellow`;

/**
 * Footer de la parte pública. La iglesia de la silueta (ver `TownSkyline`) marca
 * el eje: debajo de ella va la marca, y a los lados, los enlaces y el mapa. Al
 * final, en la misma línea, la postal del equipo y los créditos.
 */
export default function HomeFooterContent() {
  return (
    <div className="relative -mt-9 text-text-inverse">
      <TownSkyline />
      <div className="relative -mt-0.5 bg-primary px-6 pb-6 pt-8 lg:px-10">
        <div className="mx-auto grid max-w-6xl items-center gap-y-9 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-[minmax(0,1fr)_25rem_minmax(0,1fr)] lg:gap-x-0">
          {/* Marca y redes, en el eje de la iglesia */}
          <div className="flex flex-col items-center text-center sm:col-span-2 lg:order-2 lg:col-span-1 lg:border-x-2 lg:border-dashed lg:border-text-inverse/25 lg:px-8 lg:py-2">
            <CroppedLogo logo={LOGO_CROQUIS_FLORENCIA} className="w-[190px]" />
            <p className={`${youngSerif.className} mt-4 max-w-[24ch] text-balance text-xl leading-[1.25]`}>
              Uniendo caminos y construyendo puentes hacia tus raíces.
            </p>
            <div className="mt-4 flex gap-3">
              <SocialIcon size={44} href="https://facebook.com" src="/social/facebook.svg" label="Facebook" />
              <SocialIcon size={44} href="https://instagram.com" src="/social/instagram.svg" label="Instagram" />
            </div>
          </div>

          {/* Enlaces */}
          <nav aria-label="Enlaces del pie de página" className="lg:order-1 lg:pr-12">
            <p className={HEADING}>Recorre la Caravana</p>
            <ul className="mt-2 grid grid-cols-2 gap-x-4 sm:grid-cols-1">
              {LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center rounded-sm text-base leading-tight decoration-secondary decoration-2 underline-offset-[6px] hover:underline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-accent-yellow"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mapa en una sola tinta; con el cursor recobra el color, como las fotos de la portada. */}
          <div className="lg:order-3 lg:pl-12">
            <p className={HEADING}>¡Encuéntranos en el mapa!</p>
            <div className="group relative isolate mt-3 h-40 w-full sm:h-auto sm:aspect-[4/3] bg-[#fdf5e4]" style={{ clipPath: PAPER_CUT }}>
              <FlorenciaMap className="grayscale transition-[filter] duration-500 group-hover:grayscale-0" />
              {["bg-primary mix-blend-lighten", "bg-[#fdf5e4] mix-blend-multiply"].map((ink) => (
                <span
                  key={ink}
                  aria-hidden
                  className={`pointer-events-none absolute inset-0 z-10 transition-opacity duration-500 group-hover:opacity-0 ${ink}`}
                />
              ))}
            </div>
            {/* Al tacto el mapa no se arrastra (no atrapa el scroll): se abre en Google Maps. */}
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex min-h-11 items-center gap-2 rounded-sm text-base font-semibold underline decoration-secondary decoration-2 underline-offset-[6px] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-accent-yellow md:hidden"
            >
              Abrir en Google Maps
              <ArrowTopRightOnSquareIcon className="size-4" aria-hidden />
            </a>
          </div>
        </div>

        <TeamPostcard />
        <p className="mt-5 px-12 text-center text-sm text-text-inverse/85">
          © {new Date().getFullYear()} Caravana del Retorno · Florencia, Cauca
        </p>
      </div>
    </div>
  );
}
