"use client";

import React, { useRef, useState } from "react";
import { CreateButton } from "@/components/common/CreateButton";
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
      <CreateButton label="Nueva Colonia" onClick={openModal} />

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

