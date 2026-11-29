import Image from "next/image";
import FlorenciaMap from "@/components/common/FlorenciaMap";
import CroppedLogo, { LOGO_CROQUIS_FLORENCIA } from "@/components/common/CroppedLogo";
import SocialIcon from "@/components/common/SocialIcon";
import CopyrightText from "@/components/common/CopyrightText";

/** Entidades que apoyan el proyecto ("Con el apoyo de"). Logos en `public/apoyo`. */
const SUPPORTERS = [
  { name: "CodeWise", logo: "/apoyo/logo-apoyo-codewise.svg" },
  { name: "Universidad del Cauca", logo: "/apoyo/logo-apoyo-unicauca.svg" },
];

export default function HomeFooterContent() {
  return (
    <div 
      className="bg-primary relative z-20 flex flex-col -mt-9 overflow-hidden"
      style={{
        WebkitMaskImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 699 35' preserveAspectRatio='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cg transform='rotate(180 349.5 17.5)'%3E%3Cpath d='M121.358 25.939C69.823 24.413 24.105 20.344 0 0H699C403.142 0 172.894 27.465 121.358 25.939' fill='black'/%3E%3C/g%3E%3C/svg%3E"), linear-gradient(black, black)`,
        WebkitMaskSize: '100% clamp(15px, 2.5vw, 35px), 100% calc(100% - clamp(15px, 2.5vw, 35px) + 1px)',
        WebkitMaskPosition: 'top, bottom',
        WebkitMaskRepeat: 'no-repeat',
        maskImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 699 35' preserveAspectRatio='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cg transform='rotate(180 349.5 17.5)'%3E%3Cpath d='M121.358 25.939C69.823 24.413 24.105 20.344 0 0H699C403.142 0 172.894 27.465 121.358 25.939' fill='black'/%3E%3C/g%3E%3C/svg%3E"), linear-gradient(black, black)`,
        maskSize: '100% clamp(15px, 2.5vw, 35px), 100% calc(100% - clamp(15px, 2.5vw, 35px) + 1px)',
        maskPosition: 'top, bottom',
        maskRepeat: 'no-repeat',
      }}
    >
      {/* Wrapper para el patrón para no recortar la curva */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/backgrounds/topography.svg"
          alt="Topography Pattern"
          fill
          className="object-cover opacity-[0.07] mix-blend-overlay"
          priority
        />
      </div>

      {/*
        Cuatro columnas en escritorio: marca | mapa | apoyo | redes (en
        vertical, a la derecha). En celular se apilan.
      */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-6 pt-8 pb-5 md:grid-cols-[1.2fr_1fr_1fr_auto] lg:px-12">

        {/* Marca */}
        <div className="flex w-full flex-col items-center gap-3">
          <div className="drop-shadow-lg">
            <CroppedLogo logo={LOGO_CROQUIS_FLORENCIA} className="w-[150px] md:w-[170px]" />
          </div>
          <p className="max-w-xs text-center text-sm leading-relaxed text-white/80">
            Uniendo caminos y construyendo puentes hacia tus raíces.
          </p>
        </div>

        {/* Mapa (un poco más grande) */}
        <div className="flex w-full flex-col items-center gap-3">
          <h3 className="text-white font-semibold text-sm tracking-wide drop-shadow-md text-center">
            ¡Encuéntranos en el mapa!
          </h3>
          <div className="relative aspect-square w-full max-w-[200px] rounded-2xl border border-white/20 bg-white/5 shadow-2xl backdrop-blur-sm transition-transform duration-500 hover:scale-105 md:max-w-[180px] lg:max-w-[200px]">
            <div className="absolute inset-2 rounded-2xl overflow-hidden">
              <FlorenciaMap />
              <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-2xl pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Apoyo */}
        <div className="flex w-full flex-col items-center gap-3">
          <h3 className="text-white font-semibold text-sm tracking-wide drop-shadow-md text-center">
            Con el apoyo de:
          </h3>
          <div className="grid w-full max-w-[180px] grid-cols-2 gap-2 md:max-w-[150px] lg:max-w-[160px]">
            {/* Aliados: logos sobre fondo blanco para que se lean sobre el azul. */}
            {SUPPORTERS.map((supporter) => (
              <div
                key={supporter.name}
                className="aspect-square rounded-xl bg-white p-2 flex items-center justify-center transition-transform hover:-translate-y-0.5 shadow-xl"
              >
                <Image
                  src={supporter.logo}
                  alt={supporter.name}
                  width={240}
                  height={240}
                  unoptimized
                  className="size-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Redes, en vertical a la derecha (en fila en celular) */}
        <div className="flex flex-row justify-center gap-3 md:flex-col">
          <SocialIcon
            size={40}
            href="https://facebook.com"
            src="/social/facebook.svg"
            label="Facebook"
          />
          <SocialIcon
            size={40}
            href="https://instagram.com"
            src="/social/instagram.svg"
            label="Instagram"
          />
        </div>

      </div>

      {/* Barra Inferior: Derechos de Autor */}
      <div className="relative z-10 w-full border-t border-white/10 bg-black/10 backdrop-blur-sm py-2">
        <CopyrightText className="text-center text-white/60 text-xs font-light tracking-wide" />
      </div>
    </div>
  );
}
