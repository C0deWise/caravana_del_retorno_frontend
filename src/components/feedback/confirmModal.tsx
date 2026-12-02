"use client";

import React from "react";
import { FrostedModal } from "./FrostedModal";
import HorizontalSeparator from "@/components/layout/HorizontalSeparator";

interface ConfirmModalProps {
  readonly isOpen: boolean;
  readonly title: string;
  readonly details?: React.ReactNode[] | string[];
  readonly onConfirm: () => void | Promise<void>;
  readonly onCancel: () => void;
  readonly confirmLabel?: string;
  readonly cancelLabel?: string;
  readonly loading?: boolean;
  readonly confirmVariant?: "primary" | "danger";
}

export function ConfirmModal({
  isOpen,
  title,
  details = [],
  onConfirm,
  onCancel,
  confirmLabel = "Confirmar",
  cancelLabel = "Cancelar",
  loading = false,
  confirmVariant = "primary",
}: ConfirmModalProps) {
  const handleConfirm = async () => {
    try {
      await onConfirm();
    } finally {
      onCancel();
    }
  };

  return (
    <FrostedModal
      isOpen={isOpen}
      onClose={() => {
        if (!loading) onCancel();
      }}
      title={title}
      showCloseButton={!loading}
      closeOnBackdropClick={!loading}
      maxWidth="max-w-md"
    >
      <div className="space-y-4">
        <div className="h-1 w-full rounded-full overflow-hidden">
          <HorizontalSeparator />
        </div>

        {details.length > 0 && (
          <div className="text-sm sm:text-base text-text wrap-break-word max-h-[55dvh] overflow-y-auto px-1">
            {details.length === 1 ? (
              <p className="whitespace-pre-wrap text-center">{details[0]}</p>
            ) : (
              <ul className="list-disc space-y-1.5 pl-5 text-left">
                {details.map((item, idx) => {
                  const key =
                    typeof item === "string"
                      ? item
                      : (React.isValidElement(item) && item.key) || idx;
                  return (
                    <li key={key} className="whitespace-pre-wrap">
                      {item}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        )}

        <div className="flex flex-col-reverse sm:flex-row gap-3 pt-1">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="w-full sm:flex-1 cursor-pointer rounded-xl border border-gray-300 bg-white py-3 text-sm sm:text-base font-medium text-gray-700 hover:bg-gray-50 transition-all disabled:cursor-not-allowed disabled:opacity-50"
          >
            {cancelLabel}
          </button>

          <button
            type="button"
            onClick={() => void handleConfirm()}
            disabled={loading}
            className={`w-full sm:flex-1 flex items-center justify-center gap-2 cursor-pointer rounded-xl py-3 text-sm sm:text-base font-medium text-white shadow-md hover:brightness-110 transition-all disabled:cursor-not-allowed disabled:opacity-50 ${
              confirmVariant === "danger"
                ? "bg-accent-red"
                : "bg-accent-green"
            }`}
          >
            {loading && (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            )}
            <span>{loading ? "Procesando..." : confirmLabel}</span>
          </button>
        </div>
      </div>
    </FrostedModal>
  );
}
