import type { ColonyData } from "@/types/colony.types";

export const getMockColonies = (): ColonyData[] => {
  return [
    {
      codigo: 1,
      pais: "Colombia",
      departamento: "Antioquia",
      ciudad: "Medellín",
      lider: 101,
      estado: "activa"
    },
    {
      codigo: 2,
      pais: "Colombia",
      departamento: "Bogotá",
      ciudad: "Bogotá D.C.",
      lider: 101,
      estado: "activa"
    },
    {
      codigo: 3,
      pais: "España",
      departamento: null,
      ciudad: null,
      lider: null,
      estado: "inactiva"
    },
    {
      codigo: 4,
      pais: "Colombia",
      departamento: "Valle del Cauca",
      ciudad: "Cali",
      lider: 102,
      estado: "activa"
    },
    {
      codigo: 5,
      pais: "Colombia",
      departamento: "Cauca",
      ciudad: "Popayán",
      lider: 0,
      estado: "activa"
    },
    {
      codigo: 6,
      pais: "Estados Unidos",
      departamento: null,
      ciudad: null,
      lider: 103,
      estado: "activa"
    },
    {
      codigo: 7,
      pais: "Colombia",
      departamento: "Cundinamarca",
      ciudad: "Chía",
      lider: 0,
      estado: "activa"
    },
    {
      codigo: 8,
      pais: "México",
      departamento: null,
      ciudad: null,
      lider: 104,
      estado: "activa"
    }
  ];
};
