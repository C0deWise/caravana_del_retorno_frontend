import type { PublicationData } from "@/types/publication.types";

export const getMockPublications = (): PublicationData[] => {
  return [
    {
      codigo: 1,
      retorno: 1,
      autor: 101,
      nombre_autor: "Juan Pérez",
      titulo: "Apertura Caravana del Retorno 2026",
      resena: "Inicio oficial de las actividades de integración y bienvenida para todas las colonias.",
      fecha_creacion: "2026-02-10T14:30:00Z",
      multimedia_lista: [
        {
          codigo: 11,
          publicacion: 1,
          tipo: "imagen",
          formato: "webp",
          url: "/backgrounds/mesh-gestion.webp",
          descripcion: "mesh-gestion.webp",
        },
        {
          codigo: 13,
          publicacion: 1,
          tipo: "imagen",
          formato: "webp",
          url: "/backgrounds/mesh-registro.webp",
          descripcion: "mesh-registro.webp",
        },
      ],
    },
    {
      codigo: 2,
      retorno: 1,
      autor: 102,
      nombre_autor: "María Gómez",
      titulo: "Encuentro Cultural de Colonias",
      resena: "Jornada gastronómica, música tradicional y espacio de reencuentro familiar.",
      fecha_creacion: "2026-03-05T10:00:00Z",
      multimedia_lista: [
        {
          codigo: 12,
          publicacion: 2,
          tipo: "imagen",
          formato: "webp",
          url: "/backgrounds/mesh-registro.webp",
          descripcion: "mesh-registro.webp",
        },
      ],
    },
    {
      codigo: 3,
      retorno: 2,
      autor: 101,
      nombre_autor: "Juan Pérez",
      titulo: "Recomendaciones de Viaje y Logística",
      resena: "Información importante sobre puntos de encuentro, horarios de salida y documentación.",
      fecha_creacion: "2025-04-01T09:15:00Z",
      multimedia_lista: [],
    },
  ];
};
