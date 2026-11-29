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
] as const;

/* ───────────── ¿Quiénes somos? ───────────── */

/** Texto de "¿Quiénes somos?". */
export const ABOUT_COPY = {
  eyebrow: "¿Quiénes somos?",
  title: "El Retorno es de todos",
  /** Texto institucional (redactado por el equipo). */
  body: "La Caravana del Retorno nace de toda la comunidad florenciana. Los que tuvieron que salir del pueblo, a través de las décadas, han creado colonias de florencianos por todo el país y, uniendo esfuerzos para retornar, se dio origen a La Caravana del Retorno: cada ciertos años se organizan para regresar, aunque sea unos días, al lugar donde yacen sus raíces. La bienvenida la organiza un comité en Florencia, como quien recibe a un hijo que regresa a casa.",
};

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
      "Canalizamos aportes transparentes para obras y actividades que benefician a Florencia.",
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
 * Canción de un florenciano sobre el regreso (aportada por el equipo).
 * Solo se guarda el ID de YouTube; no se asumen título, autor ni fecha.
 * URL original: https://youtu.be/DfjcxOFzw24
 */
export const SONG_VIDEO = {
  youtubeId: "DfjcxOFzw24",
  eyebrow: "Somos Pueblo",
  phrase: "Florencianos que nos transmiten la vuelta a casa.",
  iframeTitle: "Canción de un florenciano sobre el regreso",
};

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
    text: "El pueblo los espera con bandas, bailes y comparsas. La caravana recorre todas las calles mientras todos se saludan y se reencuentran.",
  },
  {
    when: "Los días del Retorno",
    title: "El reencuentro",
    text: "Actividades culturales, juegos tradicionales y serenatas: todo lo que lleva a recordar, a la nostalgia y al apapacho de volver al hogar. También hay carnavales, fiestas, bailes y mucho sentido de comunidad.",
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
 * contacta a la presidenta o a un presidente de colonia para crear una nueva.
 */
export const JOIN_COPY = {
  eyebrow: "Cómo ser parte",
  title: "Todos están invitados al Retorno",
  options: [
    {
      title: "Ven a la fiesta",
      text: "El Retorno es de todos: cualquier persona puede acompañarnos en Florencia.",
      cta: null,
    },
    {
      title: "¿Eres de Florencia?",
      text: "Si eres oriundo de Florencia y necesitas alojamiento, transporte o parqueadero, únete a la colonia de tu ciudad para solicitarlo.",
      cta: { label: "Únete a tu colonia", href: "/auth/registro" },
    },
    {
      title: "¿No encuentras tu colonia?",
      text: "Escríbele a la presidenta o a un presidente de colonia para empezar una nueva en tu ciudad.",
      cta: { label: "Ver contactos", href: "/contacto" },
    },
  ],
};
