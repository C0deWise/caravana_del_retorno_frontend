"use client";

import { useState } from "react";
import { UserPlusIcon, ArrowPathIcon } from "@heroicons/react/24/solid";
import { FrostedModal } from "@/components/feedback/FrostedModal";
import { AssignLeaderModalForm } from "./AssignLeaderModalForm";
import type { ColonyData } from "@/types/colony.types";

interface AssignLeaderButtonProps {
  readonly colony: ColonyData;
  readonly onRefresh?: () => void;
}

export function AssignLeaderButton({
  colony,
  onRefresh,
}: AssignLeaderButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => {
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  const handleSuccess = () => {
    closeModal();
    onRefresh?.();
  };

  const hasLeader = colony.lider !== null && colony.lider > 0;
  const textButton = hasLeader ? "Cambiar Líder" : "Asignar Líder";

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        className={`flex flex-1 sm:flex-none lg:w-[155px] items-center justify-center gap-1.5 sm:gap-2 px-3 py-2 text-text-inverse hover:opacity-90 rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-sm active:scale-95 cursor-pointer whitespace-nowrap ${
          hasLeader ? "bg-secondary" : "bg-primary"
        }`}
        title={textButton}
      >
        {hasLeader ? (
          <ArrowPathIcon className="w-5 h-5" />
        ) : (
          <UserPlusIcon className="w-5 h-5" />
        )}
        <span>{textButton}</span>
      </button>

      <FrostedModal
        isOpen={isOpen}
        onClose={closeModal}
        title={hasLeader ? "Cambiar Líder" : "Asignar Líder"}
        subtitle={`Colonia: ${colony.departamento ? `${colony.ciudad}, ${colony.departamento}` : colony.pais}`}
        maxWidth="max-w-md"
      >
        <AssignLeaderModalForm
          colony={colony}
          onSuccess={handleSuccess}
          onCancel={closeModal}
        />
      </FrostedModal>
    </>
  );
}

