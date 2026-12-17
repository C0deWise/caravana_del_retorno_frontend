/**
 * Cenefa tallada de las secciones azules: los mismos picos de color que llevan
 * las mesas, las casas y la chiva de las estampas. Une toda la página.
 */
export default function PrintBorder({ side }: { side: "top" | "bottom" }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 h-[18px] bg-[url(/home/cenefa.svg)] bg-[length:96px_18px] bg-repeat-x ${
        side === "top" ? "top-0" : "bottom-0 -scale-y-100"
      }`}
    />
  );
}
