import Image from "next/image";
import { youngSerif } from "@/features/home/landing/config/fonts.config";
import { PAPER, PERFORATED } from "@/features/home/landing/config/print.config";

/** Integrantes de CodeWise, en orden alfabético. */
const TEAM = [
  { name: "Andrea Realpe", email: "andrearealpe@unicauca.edu.co" },
  { name: "Ashlee Campaz", email: "ashleecampaz@unicauca.edu.co" },
  { name: "Juan Ante", email: "juanantec@unicauca.edu.co" },
  { name: "Lina Díaz", email: "linaalexdiaz@unicauca.edu.co" },
  { name: "Mónica Castellanos", email: "monicacastellanos@unicauca.edu.co" },
] as const;

/** Las estampillas: los logos de `public/apoyo`. */
const STAMPS = [
  { name: "CodeWise", src: "/apoyo/logo-apoyo-codewise.webp", tilt: "-rotate-2" },
  { name: "Universidad del Cauca, Ingeniería de Sistemas", src: "/apoyo/logo-apoyo-unicauca.webp", tilt: "rotate-1" },
] as const;

/**
 * Postal pequeña con quienes hicieron la página: el mensaje a un lado, los
 * nombres en los renglones de la dirección y los dos logos como estampillas.
 */
export default function TeamPostcard() {
  return (
    <section
      aria-label="Equipo que hizo esta página"
      className="mx-auto mt-10 grid w-full max-w-[34rem] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-[3px] p-4 text-primary lg:max-w-[58rem] lg:grid-cols-[minmax(0,1fr)_auto_auto] lg:gap-6 lg:px-6 lg:py-4"
      style={PAPER}
    >
      <div>
        <p className={`${youngSerif.className} text-lg leading-tight lg:text-xl`}>Hecho con cariño por CodeWise</p>
        <p className="mt-1.5 text-pretty text-[0.8125rem] leading-snug lg:text-sm">
          Proyecto de Ingeniería de Software de la Universidad del Cauca.
        </p>
      </div>

      {/* Estampillas con matasellos */}
      <div className="relative flex w-fit gap-1 lg:order-3 lg:gap-2">
        {STAMPS.map(({ name, src, tilt }) => (
          <span key={name} className={`drop-shadow-[0_1px_1px_rgba(2,64,89,0.35)] ${tilt}`}>
            <span className="block size-[3.75rem] bg-white p-1.5 lg:size-24 lg:p-2.5" style={PERFORATED}>
              <Image src={src} alt={name} width={152} height={152} className="size-full object-contain" />
            </span>
          </span>
        ))}
        <svg aria-hidden viewBox="0 0 90 30" className="pointer-events-none absolute -left-3 bottom-0 w-10 lg:w-14 fill-none stroke-primary/45 stroke-2">
          {[4, 12, 20, 28].map((y) => (
            <path key={y} d={`M0 ${y}q7.5-6 15 0t15 0 15 0 15 0 15 0 15 0`} />
          ))}
        </svg>
      </div>

      <ul className="col-span-2 text-[0.8125rem] lg:text-sm lg:order-2 lg:col-span-1 lg:border-l-2 lg:border-dashed lg:border-primary/30 lg:pl-6">
        {TEAM.map(({ name, email }) => (
          <li
            key={email}
            className="flex flex-col border-b border-primary/25 py-1 leading-snug last:border-b-0 min-[420px]:flex-row min-[420px]:justify-between min-[420px]:gap-5 lg:py-0.5"
          >
            <span className="font-semibold">{name}</span>
            <a
              href={`mailto:${email}`}
              className="rounded-sm decoration-secondary decoration-2 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
            >
              {email}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
