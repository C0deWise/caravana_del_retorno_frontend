import { NavItem, NavItemType } from "../types/navbar.types";

/**
 * Menú del header público. Cada enlace lleva a su página o sección:
 * "¿Quiénes somos?" baja a esa sección de /inicio y "Patrimonio" abre la
 * galería por Retorno (ruta `/historia`).
 */
export const homeNavItems: NavItem[] = [
  { label: "¿Quiénes somos?", href: "/inicio#quienes-somos", type: NavItemType.LINK },
  { label: "Patrimonio", href: "/historia", type: NavItemType.LINK },
  { label: "Programación", href: "/programacion", type: NavItemType.LINK },
  { label: "Donar", href: "/donar", type: NavItemType.LINK },
  { label: "Contacto", href: "/contacto", type: NavItemType.LINK },
  { label: "Login", type: NavItemType.LOGIN },
];
