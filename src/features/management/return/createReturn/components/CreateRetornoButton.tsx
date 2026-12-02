"use client";

import { useRef, useState } from "react";
import { CreateButton } from "@/components/common/CreateButton";
import { FrostedModal } from "@/components/feedback/FrostedModal";
import { CreateRetornoModalForm } from "./CreateRetornoModalForm";

interface CreateRetornoButtonProps {
  readonly onRefresh?: () => void;
}

export function CreateRetornoButton({ onRefresh }: CreateRetornoButtonProps) {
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
      <CreateButton label="Nuevo Retorno" onClick={openModal} />

      <FrostedModal
        isOpen={isOpen}
        title="Crear Retorno"
        subtitle="Seleccione el año para el nuevo retorno."
        onClose={closeModal}
        maxWidth="max-w-md"
      >
        <CreateRetornoModalForm
          ref={formRef}
          onSuccess={handleSuccess}
          onCancel={closeModal}
        />
      </FrostedModal>
    </>
  );
}
