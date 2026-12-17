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

/**
 * Canciones del disco de vinilo de "Somos Pueblo" (se giran una a una).
 * La primera es la principal. Las descripciones son un borrador del equipo
 * de desarrollo: revisarlas con la organización.
 */
export interface SongTrack {
  title: string;
  artist: string;
  youtubeId: string;
  description: string;
  /** Color de la etiqueta del disco y del acento de la canción. */
  color: string;
}

export const SONG_TRACKS: readonly SongTrack[] = [
  {
    title: "Regresar a mi pueblo",
    artist: "Vladimir Meneses",
    youtubeId: SONG_VIDEO.youtubeId,
    description:
      "La canción de un florenciano sobre la alegría de volver: el camino de regreso, la familia que espera y el pueblo que no se olvida.",
    color: "#f28f38",
  },
  {
    title: "Pa' mi pueblo",
    artist: "Fierro Duro",
    youtubeId: "WaWo_1S51_E",
    description: "Un canto al terruño y a las ganas de volver a las calles y a la gente de siempre.",
    color: "#038c4a",
  },
  {
    title: "Pueblito viejo",
    artist: "Garzón y Collazos",
    youtubeId: "g2dxLdFw_4c",
    description:
      "Un clásico de la música andina colombiana en la voz del dueto Garzón y Collazos: la nostalgia por el pueblo de la infancia.",
    color: "#ffb900",
  },
  {
    title: "Mi pueblo natal",
    artist: "Grupo Niche",
    youtubeId: "ixbIeqcsBUI",
    description: "Salsa del Grupo Niche que le canta a la tierra donde uno nació y al deseo de regresar.",
    color: "#ec1e25",
  },
  {
    title: "El regreso",
    artist: "Efraín Orozco (versión Katie)",
    youtubeId: "7ZsDu5hY_rY",
    description: "Una canción del maestro caucano Efraín Orozco sobre volver a casa, en la versión de Katie.",
    color: "#5fb3d9",
  },
  {
    title: "Te invito",
    artist: "Herencia de Timbiquí",
    youtubeId: "eaKG17XoQ48",
    description: "Música del Pacífico caucano: una invitación a conocer la tierra, su gente y su fiesta.",
    color: "#c56cf0",
  },
  {
    title: "Te vengo a canta'",
    artist: "Grupo Bahía",
    youtubeId: "xq3M_h8LD_I",
    description: "Grupo Bahía, referente de la música del Pacífico, con una canción de reencuentro y celebración.",
    color: "#f28f38",
  },
];

/** Canciones mencionadas por la organización que aún no tienen video. */
export const SONGS_WITHOUT_VIDEO: readonly { title: string; artist: string }[] = [
  { title: "El retorno soy yo", artist: "Vladimir Meneses" },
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
