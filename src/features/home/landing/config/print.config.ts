import type { CSSProperties } from "react";

/** Papel: fibra muy tenue y bordes apenas tostados por los años. */
export const PAPER: CSSProperties = {
  backgroundColor: "#fdf5e4",
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='f'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .45 0 0 0 0 .33 0 0 0 0 .15 0 0 0 .16 0'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23f)'/%3E%3C/svg%3E")`,
  boxShadow: "inset 0 0 50px rgba(160,110,40,0.16)",
};

/** Cartulina de postal vieja: grano fino, esquinas gastadas y sombra de objeto real. */
export const CARD: CSSProperties = {
  backgroundColor: "#f5eedd",
  backgroundImage: [
    `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='f'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .35 0 0 0 0 .3 0 0 0 0 .22 0 0 0 .22 -.04'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23f)'/%3E%3C/svg%3E")`,
    "radial-gradient(circle at 0 0,rgba(255,250,240,0.8) 0 3px,transparent 8px)",
    "radial-gradient(circle at 100% 100%,rgba(255,250,240,0.8) 0 4px,transparent 10px)",
    "linear-gradient(115deg,transparent 60%,rgba(120,92,50,0.1) 100%)",
  ].join(","),
  boxShadow: "inset 0 0 0 1px rgba(120,92,50,0.18), 0 22px 40px -18px rgba(0,10,15,0.7)",
};

/** Borde dentado de la estampilla: agujeros en cuadrícula, tapados en el centro. */
export const PERFORATED: CSSProperties = {
  maskImage: "radial-gradient(circle at center, transparent 3px, black 3.5px), linear-gradient(black, black)",
  maskSize: "12px 12px, calc(100% - 8px) calc(100% - 8px)",
  maskPosition: "-6px -6px, center",
  maskRepeat: "repeat, no-repeat",
};

/** Papel cortado a mano, igual al borde del logo. */
export const PAPER_CUT =
  "polygon(0.6% 1.6%,19% 0,44% 1.2%,71% 0.2%,99.4% 1.4%,100% 27%,99% 55%,99.8% 98.6%,76% 100%,48% 98.8%,22% 99.8%,0 98.6%,0.9% 66%,0 34%)";
