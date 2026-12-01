import React from "react";
import { X } from "lucide-react";
import { AnimatedModal } from "./AnimatedModal";

export interface FrostedModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly title?: string;
  readonly subtitle?: string;
  readonly showCloseButton?: boolean;
  readonly closeOnBackdropClick?: boolean;
  readonly maxWidth?: string;
  readonly children: React.ReactNode;
}

export function FrostedModal({
  isOpen,
  onClose,
  title,
  subtitle,
  showCloseButton = true,
  closeOnBackdropClick = true,
  maxWidth = "max-w-md",
  children,
}: FrostedModalProps) {
  return (
    <AnimatedModal
      isOpen={isOpen}
      onBackdropClick={closeOnBackdropClick ? onClose : undefined}
      maxWidth={maxWidth}
    >
      <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl w-full p-5 sm:p-6 border border-white/40 relative">
        {(title || showCloseButton) && (
          <div className="flex items-start justify-between gap-3 mb-2.5 sm:mb-4">
            {title ? (
              <div className="min-w-0 flex-1 text-left">
                <h2 className="text-xl sm:text-2xl font-bold text-primary leading-tight">
                  {title}
                </h2>
                {subtitle && (
                  <p className="text-sm sm:text-base text-text-muted mt-0.5 leading-snug">
                    {subtitle}
                  </p>
                )}
              </div>
            ) : (
              <div />
            )}

            {showCloseButton && (
              <button
                type="button"
                onClick={onClose}
                className="shrink-0 p-1.5 rounded-full bg-red-500 text-white hover:bg-red-600 shadow-md hover:shadow-lg transition-all cursor-pointer"
                aria-label="Cerrar modal"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        )}

        {children}
      </div>
    </AnimatedModal>
  );
}
