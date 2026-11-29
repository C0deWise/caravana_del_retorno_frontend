import HomeHeader from "@/features/home/header/components/HomeHeader";
import HomeFooter from "@/features/home/footer/components/HomeFooter";
import PublicScroll from "@/components/layout/PublicScroll";

/**
 * Marco único de la parte pública: /inicio, /historia (Patrimonio),
 * /programacion, /donar y /contacto.
 *
 * - El grupo `(publico)` no cambia las URL; solo hace que todas estas páginas
 *   compartan este layout. Al navegar entre ellas, el header y el footer NO se
 *   vuelven a montar (no parpadean) y solo cambia el contenido.
 * - El scroll ocurre dentro de `.custom-scrollbar`, no en la ventana.
 *   `PublicScroll` lo lleva arriba al cambiar de página y baja a las anclas.
 * - El contenido ocupa al menos el alto disponible, así el footer queda
 *   siempre abajo aunque la página sea corta (igual en todas las páginas).
 */
export default function PublicLayout({
  children,
}: {
  readonly children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 flex flex-col overflow-hidden bg-bg">
      <HomeHeader />
      <div className="custom-scrollbar flex flex-1 flex-col overflow-y-auto">
        <PublicScroll />
        <main className="flex flex-1 flex-col">{children}</main>
        <HomeFooter />
      </div>
    </div>
  );
}
