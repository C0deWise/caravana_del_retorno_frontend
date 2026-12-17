/**
 * Textos de la landing pública (/inicio), en un solo lugar para editarlos sin
 * tocar los componentes.
 *
 * Reglas:
 *  - Aquí solo vive TEXTO INSTITUCIONAL (lema, valores, pilares, etapas).
 *  - Ninguna cifra ni descripción de fotografías se define aquí: las cifras
 *    llegan del backend (`useLandingData`) y las fotos no llevan leyenda.
 *  - Las rutas de imágenes siguen la nomenclatura de `public/fotos` y
 *    `public/home/icons`.
 */

/* ───────────── Portada ───────────── */

/** Lema y acción principal de la portada. */
export const HERO_COPY = {
  motto:
    "En Florencia, Cauca, siempre volvemos a nuestras raíces, volvemos a nuestra gente. Conoce más del Corazón Verde del Sur del Cauca.",
  cta: { label: "Sé parte del Retorno", href: "/auth/registro" },
};

/* ───────────── Valores ───────────── */

/** Valores de la Caravana: etiquetas de las tarjetas de fotos de "¿Quiénes somos?". */
export const VALUES = ["Reencuentro", "Comunidad", "Orgullo", "Cultura"] as const;

/** Palabras de la franja en movimiento (en bucle, en este orden). */
export const TICKER_LABELS = [
  "Cultura",
  "Reencuentro",
  "Comunidad",
  "Orgullo",
  "Florencia",
  "Cauca",
  "Tradición",
  "Integración",
  "Memorias",
  "Patrimonio",
] as const;

/* ───────────── ¿Quiénes somos? ───────────── */

/** Texto de "¿Quiénes somos?". */
export const ABOUT_COPY = {
  eyebrow: "¿Quiénes somos?",
  title: "El Retorno es de todos",
  /** Texto institucional (redactado por el equipo). */
  body: "La Caravana del Retorno nace de toda la comunidad florenciana. Los que tuvieron que salir del pueblo, a través de las décadas, han creado colonias de florencianos por todo el país y en el exterior, uniendo esfuerzos para retornar. Así se dio origen a La Caravana del Retorno: cada ciertos años, los paisanos, sus familias y amigos se organizan para regresar, aunque sea unos días, al lugar donde yacen sus raíces. La bienvenida la organiza un comité en Florencia, como quien recibe a un hijo que regresa a casa.",
};

/** Año del primer Retorno (confirmado por la organización). */
export const FIRST_RETURN_YEAR = 1968;

/** Aniversario: el Retorno de 2028 cumple 60 años (bodas de diamante). */
export const ANNIVERSARY_COPY = `Desde ${FIRST_RETURN_YEAR} · En 2028 celebramos 60 años: bodas de diamante`;

/* ───────────── Pilares ───────────── */

/** Pilar de la Caravana: título, descripción e ícono (`public/home/icons`). */
export interface PillarItem {
  title: string;
  description: string;
  icon: string;
}

export const PILLARS_TITLE = "Nuestros pilares";

export const PILLARS: readonly PillarItem[] = [
  {
    title: "Colonias",
    description:
      "Agrupan a los florencianos por ciudad para organizarse, viajar juntos y mantenerse en contacto.",
    icon: "/home/icons/pilar-colonias.svg",
  },
  {
    title: "Caravana del Retorno",
    description:
      "Cada caravana es un reencuentro planificado: programación, actividades culturales, transporte, hospedaje y carnaval.",
    icon: "/home/icons/pilar-caravana.svg",
  },
  {
    title: "Donaciones",
    description:
      "Canalizamos aportes transparentes para financiar a retornantes que necesiten apoyo monetario para poder volver y actividades que benefician a Florencia.",
    icon: "/home/icons/pilar-donaciones.svg",
  },
  {
    title: "Patrimonio",
    description:
      "Preservamos la memoria colectiva con fotografías, videos y testimonios de varias generaciones.",
    icon: "/home/icons/pilar-patrimonio.svg",
  },
];

/* ───────────── Colonias ───────────── */

/** Etiquetas de los indicadores. Los valores SIEMPRE vienen del backend. */
export const INDICATOR_LABELS = {
  colonias: "Colonias activas",
  retornos: "Retornos realizados",
  publicaciones: "Publicaciones históricas",
} as const;

/** Textos de la sección de colonias (la lista viene del backend). */
export const COLONIES_COPY = {
  title: "Colonias que nos reúnen",
  body: "Florencianos organizados desde distintas ciudades de Colombia. Cada colonia tiene un presidente que gestiona sus retornantes y publicaciones.",
  empty: "Las colonias aparecerán aquí en cuanto estén disponibles.",
};

/* ───────────── Canción (final de la página) ───────────── */

/**
 * Canción principal: "Regresar a mi pueblo", de Vladimir Meneses (florenciano).
 * URL original: https://youtu.be/DfjcxOFzw24
 */
export const SONG_VIDEO = {
  youtubeId: "DfjcxOFzw24",
  eyebrow: "Somos Pueblo",
  phrase: "Florencianos que nos transmiten la vuelta a casa.",
  iframeTitle: "Regresar a mi pueblo, de Vladimir Meneses",
};

/** Otras canciones que hablan del regreso al pueblo (lista de la organización). */
export const MORE_SONGS_TITLE = "Más canciones del regreso";

/** Canción de la lista; `url` es su video en YouTube (`null` si aún no se tiene). */
export interface SongItem {
  title: string;
  artist: string;
  url: string | null;
}

export const MORE_SONGS: readonly SongItem[] = [
  { title: "El retorno soy yo", artist: "Vladimir Meneses", url: null },
  { title: "Pa' mi pueblo", artist: "Fierro Duro", url: "https://www.youtube.com/watch?v=WaWo_1S51_E" },
  { title: "Pueblito viejo", artist: "Garzón y Collazos", url: "https://www.youtube.com/watch?v=g2dxLdFw_4c" },
  { title: "Mi pueblo natal", artist: "Grupo Niche", url: "https://www.youtube.com/watch?v=ixbIeqcsBUI" },
  { title: "El regreso", artist: "Efraín Orozco (versión Katie)", url: "https://www.youtube.com/watch?v=7ZsDu5hY_rY" },
  { title: "Te invito", artist: "Herencia de Timbiquí", url: "https://www.youtube.com/watch?v=eaKG17XoQ48" },
  { title: "Te vengo a canta'", artist: "Grupo Bahía", url: "https://www.youtube.com/watch?v=xq3M_h8LD_I" },
];

/* ───────────── Próximo Retorno ───────────── */

/** Año del próximo Retorno (confirmado por la organización). Sin fechas aún: no se muestran. */
export const NEXT_RETURN_YEAR = 2028;

/**
 * "Así es el Retorno": el recorrido de inicio a fin, contado por la
 * organización (cómo se preparan las colonias, el encuentro en Popayán, la
 * llegada a Florencia y los días del Retorno).
 */
export const JOURNEY_COPY = {
  eyebrow: "El recorrido",
  title: "Así es el Retorno",
  intro: "De cada ciudad hasta las calles de Florencia.",
};

/** Etapas del recorrido, en orden. */
export const JOURNEY_STEPS: readonly {
  when: string;
  title: string;
  text: string;
}[] = [
  {
    when: "En cada ciudad",
    title: "Las colonias se preparan",
    text: "Las colonias organizadas en distintas ciudades se unen, recaudan fondos y hacen actividades de integración. Así preparan el regreso a Florencia y el regalo que cada colonia le lleva al pueblo.",
  },
  {
    when: "Popayán, Cauca",
    title: "Partida",
    text: "Los retornantes llegan a Popayán como punto de encuentro; de ahí parte La Caravana de carros, motos y chivas de vuelta hacia Florencia.",
  },
  {
    when: "Florencia",
    title: "La llegada",
    text: "El pueblo los espera con bandas, bailes y comparsas. La caravana recorre todas las calles mientras todos se saludan, cantan y se reencuentran.",
  },
  {
    when: "Los días del Retorno",
    title: "El reencuentro",
    text: "Actividades culturales, juegos tradicionales, gastronomía y serenatas: todo lo que lleva a recordar, a la nostalgia y al apapacho de volver al hogar. También hay carnavales, fiestas, bailes y mucho sentido de comunidad.",
  },
  {
    when: "Al final",
    title: "El regreso",
    text: "Pasados los días, cada quien regresa a su ciudad. Hasta el próximo Retorno.",
  },
];

/**
 * "Cómo ser parte": todos están invitados; quien es de Florencia y necesita
 * alojamiento u otros servicios se une a su colonia; si no la encuentra,
 * contacta al Coordinador General o a un presidente de colonia para crear una nueva.
 */
export const JOIN_COPY = {
  eyebrow: "Cómo ser parte",
  title: "Todos están invitados a la Caravana del Retorno",
  options: [
    {
      title: "Ven a la fiesta",
      text: "El Retorno es de todos: cualquier persona puede acompañarnos en Florencia.",
      cta: null,
    },
    {
      title: "¿Eres de Florencia?",
      text: "Si eres oriundo de Florencia o necesitas alojamiento, transporte o parqueadero para participar en la Caravana del Retorno, únete a la colonia de tu ciudad para solicitarlo.",
      cta: { label: "Únete a tu colonia", href: "/auth/registro" },
    },
    {
      title: "¿No encuentras tu colonia?",
      text: "Escríbele al Coordinador General o a algún presidente de colonia para construir una nueva en tu ciudad.",
      cta: { label: "Ver contactos", href: "/contacto" },
    },
  ],
};
