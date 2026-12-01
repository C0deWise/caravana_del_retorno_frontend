"use client";

import { useState } from "react";
import { UsersIcon } from "@heroicons/react/24/solid";
import { FrostedModal } from "@/components/feedback/FrostedModal";
import type { ColonyData } from "@/types/colony.types";
import { ColonyMembersModal } from "./ColonyMembersModal";

interface ColonyMembersButtonProps {
  readonly colony: ColonyData;
}

export function ColonyMembersButton({ colony }: ColonyMembersButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  const fullLocation = colony.departamento
    ? `${colony.ciudad}, ${colony.departamento}, ${colony.pais}`
    : colony.pais;

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        className="flex flex-1 sm:flex-none lg:w-[155px] items-center justify-center gap-1.5 sm:gap-2 px-3 py-2 bg-accent-yellow text-text-inverse hover:opacity-90 rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-sm active:scale-95 cursor-pointer whitespace-nowrap"
        title="Ver miembros"
      >
        <UsersIcon className="w-5 h-5" />
        <span>Miembros</span>
      </button>

      <FrostedModal
        isOpen={isOpen}
        onClose={closeModal}
        title="Miembros de Colonia"
        subtitle={fullLocation}
        maxWidth="max-w-lg"
      >
        <ColonyMembersModal colony={colony} onClose={closeModal} />
      </FrostedModal>
    </>
  );
}
