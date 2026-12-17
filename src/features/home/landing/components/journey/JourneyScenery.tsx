/**
 * Loma cercana de "Así es el Retorno": la caravana se pierde detrás de ella para
 * entrar al pueblo. Es del color del papel, con surcos tallados como los de las estampas.
 */
export function NearRidge({ className = "" }: { className?: string }) {
  const line = "M0 66C130 22 258 33 380 76S602 136 730 113S958 12 1120 36S1342 94 1440 50";
  return (
    <svg aria-hidden viewBox="0 0 1440 170" preserveAspectRatio="none" className={`pointer-events-none ${className}`}>
      <path d={`${line}V170H0Z`} fill="#fdf5e4" />
      <path d={line} fill="none" stroke="#f28f38" strokeWidth="5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
