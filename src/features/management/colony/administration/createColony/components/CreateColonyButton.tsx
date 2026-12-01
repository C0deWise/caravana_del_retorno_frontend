"use client";

import React, { useRef, useState } from "react";
import { PlusIcon } from "@heroicons/react/24/solid";
import { FrostedModal } from "@/components/feedback/FrostedModal";
import { CreateColonyModalForm } from "./CreateColonyModalForm";

interface CreateColonyButtonProps {
  readonly onRefresh?: () => void;
}

export function CreateColonyButton({ onRefresh }: CreateColonyButtonProps) {
  const formRef = useRef<{ reset: () => void }>(null);
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => {
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    formRef.current?.reset();
  };

  const handleSuccess = () => {
    closeModal();
    onRefresh?.();
  };

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        className="flex h-full sm:h-auto items-center justify-center gap-1.5 sm:gap-2.5 px-3.5 py-2 sm:px-5 sm:py-3 bg-accent-green text-text-inverse hover:opacity-90 rounded-xl text-xs sm:text-base font-semibold transition-all shadow-md active:scale-95 cursor-pointer"
        title="Nueva Colonia"
      >
        <PlusIcon className="w-4 h-4 sm:w-6 sm:h-6" />
        <span>Nueva Colonia</span>
      </button>

      <FrostedModal
        isOpen={isOpen}
        onClose={closeModal}
        title="Crear Colonia"
        subtitle="Seleccione la ubicación de la nueva colonia."
        maxWidth="max-w-md"
      >
        <CreateColonyModalForm
          ref={formRef}
          onSuccess={handleSuccess}
          onCancel={closeModal}
        />
      </FrostedModal>
    </>
  );
}

