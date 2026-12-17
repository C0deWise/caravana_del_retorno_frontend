export const MAPS_URL = "https://www.google.com/maps/place/Florencia,+Cauca";

/** Mapa de Florencia, Cauca. La forma y el marco los pone quien lo usa; `className` va al mapa. */
export default function FlorenciaMap({ className = "" }: { readonly className?: string }) {
  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Capa para móvil: evita que el mapa secuestre el scroll y todo el cuadro abre Maps. El enlace con texto lo pone quien lo usa. */}
      <a
        href={MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden
        className="absolute inset-0 z-20 md:hidden"
      />
      <iframe
        title="Florencia, Cauca - Google Maps"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.0970598463127!2d-77.07293299999999!3d1.6830614999999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e2f044495fb4d39%3A0x68adaff44d74ed82!2sFlorencia%2C%20Cauca!5e0!3m2!1ses!2sco!4v1773015079612!5m2!1ses!2sco"
        className={`pointer-events-none block md:pointer-events-auto ${className}`}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
        loading="lazy"
      ></iframe>
    </div>
  );
}
