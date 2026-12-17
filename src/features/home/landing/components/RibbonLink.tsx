import Link from "next/link";
import { youngSerif } from "../config/fonts.config";

/**
 * Tabla del botón: cinta con cola de golondrina, como los letreros de las
 * carrozas (ver `RoadSign`). Con el cursor, las puntas se estiran.
 */
const RIBBON =
  "absolute inset-0 transition-[inset] duration-300 ease-out [clip-path:polygon(0_0,100%_0,calc(100%-1rem)_50%,100%_100%,0_100%,1rem_50%)] group-hover:-inset-x-2.5 motion-reduce:transition-none";

/** Acción principal de la landing: un letrero tallado que se hunde al presionarlo. */
export default function RibbonLink({ href, children, className = "" }: { href: string; children: string; className?: string }) {
  return (
    <Link
      href={href}
      className={`group relative inline-flex min-h-12 w-fit items-center justify-center whitespace-nowrap rounded-sm px-11 text-[#01222f] focus-visible:outline-[3px] focus-visible:outline-offset-[6px] focus-visible:outline-primary ${className}`}
    >
      <span aria-hidden className={`${RIBBON} translate-y-1 bg-[#a9531a]`} />
      <span aria-hidden className={`${RIBBON} bg-secondary group-active:translate-y-[3px]`} />
      {/* Marcas de talla, como en los letreros de las carrozas. */}
      <svg
        aria-hidden
        viewBox="0 0 200 50"
        preserveAspectRatio="none"
        className="absolute inset-0 size-full opacity-60 group-active:translate-y-[3px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <path vectorEffect="non-scaling-stroke" d="M15 13L22 14M16.500 25L25 25M15 37L22 36M185 13L178 14M183.500 25L175 25M185 37L178 36" />
      </svg>
      <span className={`${youngSerif.className} relative text-lg group-active:translate-y-[3px]`}>{children}</span>
    </Link>
  );
}
