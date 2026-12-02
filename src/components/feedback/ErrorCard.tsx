"use client";

interface ErrorCardProps {
  readonly title?: string;
  readonly message: string;
  readonly onRetry?: () => void;
  readonly retryLabel?: string;
  readonly className?: string;
}

export function ErrorCard({
  title = "Error de Conexión",
  message,
  onRetry,
  retryLabel = "Reintentar",
  className = "",
}: ErrorCardProps) {
  return (
    <div className={`flex justify-center px-4 sm:px-6 md:px-8 py-6 ${className}`}>
      <div className="bg-white/75 backdrop-blur-xl border border-accent-red/30 text-accent-red rounded-2xl p-6 text-center w-full max-w-md shadow-xl">
        <p className="font-semibold mb-2">{title}</p>
        <p className="text-sm text-text-muted">{message}</p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="mt-4 bg-accent-red text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-accent-red/90 transition-all shadow-md active:scale-95 cursor-pointer"
          >
            {retryLabel}
          </button>
        )}
      </div>
    </div>
  );
}
