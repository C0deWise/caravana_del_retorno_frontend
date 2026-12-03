"use client";

import { useState } from "react";
import { CreateButton } from "@/components/common/CreateButton";
import { CreatePublicationModal } from "./CreatePublicationModal";
import { RequireAuth } from "@/auth/components/RequireAuth";

interface CreatePublicationButtonProps {
  readonly onRefresh?: () => void;
  readonly retornoId?: number;
}

export function CreatePublicationButton({
  onRefresh,
  retornoId,
}: CreatePublicationButtonProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <RequireAuth>
      <>
        <CreateButton
          label="Nueva Publicación"
          mobileLabel="Nueva"
          onClick={() => setIsModalOpen(true)}
        />

        <CreatePublicationModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onRefresh={onRefresh}
          fixedRetornoId={retornoId}
        />
      </>
    </RequireAuth>
  );
}
