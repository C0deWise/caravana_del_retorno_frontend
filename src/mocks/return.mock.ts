import type { Retorno } from "@/types/retorno.types";

export const getMockReturns = (): Retorno[] => {
  return [
    {
      codigo: 1,
      fecha_creacion: "2026-01-15T10:00:00Z",
      anio: 2026,
      estado: "activo",
    },
    {
      codigo: 2,
      fecha_creacion: "2025-02-10T09:30:00Z",
      anio: 2025,
      estado: "en_curso",
    },
    {
      codigo: 3,
      fecha_creacion: "2024-03-05T14:20:00Z",
      anio: 2024,
      estado: "finalizado",
    },
    {
      codigo: 4,
      fecha_creacion: "2023-01-20T08:45:00Z",
      anio: 2023,
      estado: "finalizado",
    },
  ];
};
