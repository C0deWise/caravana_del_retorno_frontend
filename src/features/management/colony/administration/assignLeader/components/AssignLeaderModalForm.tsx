"use client";

import { useState, useEffect } from "react";
import { XMarkIcon } from "@heroicons/react/24/solid";
import { useAssignLeaderToColony } from "../hooks/useAssignLeader";
import { useGetUser } from "@/hooks/useGetUser";
import type { UserSearchResult } from "@/types/user.types";
import type { ColonyData } from "@/types/colony.types";
import { ConfirmModal } from "@/components/feedback/confirmModal";
import { UserSearchField } from "@/components/forms/UserSearchField";
import { ExpandableContent } from "@/components/layout/ExpandableContent";
import HorizontalSeparator from "@/components/layout/HorizontalSeparator";
import { useToast } from "@/components/feedback/Toast";

interface AssignLeaderModalFormProps {
  readonly colony: ColonyData;
  readonly onSuccess?: () => void;
  readonly onCancel?: () => void;
}

export function AssignLeaderModalForm({
  colony,
  onSuccess,
  onCancel,
}: AssignLeaderModalFormProps) {
  const {
    assignLeader,
    loading: assignLoading,
    error: assignError,
  } = useAssignLeaderToColony();

  const {
    getUser,
    user: currentLeader,
    loading: currentLeaderLoading,
  } = useGetUser();

  const { showToast } = useToast();

  const [selectedUser, setSelectedUser] = useState<UserSearchResult | null>(
    null,
  );
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const hasLeader = colony.lider !== null && colony.lider > 0;

  useEffect(() => {
    if (hasLeader && colony.lider !== null) {
      getUser(colony.lider);
    }
  }, [hasLeader, colony.lider, getUser]);

  const handleSelectUser = (user: UserSearchResult) => {
    setSelectedUser(user);
  };

  const fullLocation = colony.departamento
    ? `${colony.ciudad}, ${colony.departamento}, ${colony.pais}`
    : colony.pais;

  const handleModalConfirm = async () => {
    if (!selectedUser) return;
    const ok = await assignLeader({
      coloniaCodigo: colony.codigo,
      liderId: selectedUser.id,
      isChange: hasLeader,
    });
    
    setShowConfirmModal(false);
    
    if (ok) {
      showToast(`¡Líder ${selectedUser.nombre} asignado a ${fullLocation} con éxito!`, "success");
      onSuccess?.();
    }
  };

  useEffect(() => {
    if (assignError) {
      if (selectedUser) {
        showToast(
          `El usuario ${selectedUser.nombre} ${selectedUser.apellido} no se pudo asignar como líder en la colonia de ${fullLocation}.`,
          "error"
        );
      } else {
        showToast(assignError, "error");
      }
      onCancel?.();
    }
  }, [assignError, showToast, selectedUser, fullLocation, onCancel]);


  const getLeaderContent = () => {
    if (currentLeaderLoading) {
      return (
        <p className="text-xs text-text-muted italic animate-pulse">
          Cargando información del líder...
        </p>
      );
    }

    if (currentLeader) {
      return (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary font-bold text-sm">
            {currentLeader.nombre.charAt(0)}
            {currentLeader.apellido.charAt(0)}
          </div>
          <div>
            <p className="text-sm font-bold text-text">
              {currentLeader.nombre} {currentLeader.apellido}
            </p>
            <p className="text-xs text-text-muted">
              CC: {currentLeader.documento}
            </p>
          </div>
        </div>
      );
    }

    return (
      <p className="text-xs text-text-muted italic">
        No se pudo cargar la información (ID: {colony.lider})
      </p>
    );
  };

  return (
    <div className="space-y-4">
      <div className="h-1 w-full rounded-full overflow-hidden">
        <HorizontalSeparator />
      </div>

      {hasLeader && (
        <div className="p-3.5 rounded-xl bg-secondary/5 border border-secondary/20">
          <p className="text-xs font-bold uppercase tracking-widest text-secondary mb-1">
            Líder Actual
          </p>
          {getLeaderContent()}
        </div>
      )}

      <div className="space-y-4 sm:space-y-5">
        <UserSearchField
          variant="autocomplete"
          onSelect={handleSelectUser}
          onModeChange={() => setSelectedUser(null)}
          excludeIds={hasLeader && colony.lider !== null ? [colony.lider] : []}
        />

        <ExpandableContent isOpen={!!selectedUser}>
          <div className="px-4 py-3 rounded-xl bg-primary/5 border border-primary/10 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">
                Selección
              </p>
              <p className="text-sm font-bold text-text">
                {selectedUser?.nombre} {selectedUser?.apellido}
              </p>
              <p className="text-xs text-text-muted">
                {selectedUser?.documento}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedUser(null)}
              className="flex items-center justify-center p-2 text-text-inverse bg-accent-red hover:opacity-90 rounded-xl transition-all shadow-md active:scale-95 cursor-pointer shrink-0"
              title="Limpiar selección"
            >
              <XMarkIcon className="w-5 h-5" />
            </button>
          </div>
        </ExpandableContent>

        <div className="flex flex-col-reverse sm:flex-row gap-3 pt-1">
          <button
            type="button"
            onClick={onCancel}
            className="w-full sm:flex-1 py-3 rounded-xl font-medium border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 transition-all cursor-pointer"
          >
            Cancelar
          </button>

          <button
            type="button"
            onClick={() => setShowConfirmModal(true)}
            disabled={!selectedUser || assignLoading}
            className="w-full sm:flex-1 py-3 rounded-xl font-medium bg-secondary hover:bg-secondary/90 text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-secondary/20 cursor-pointer"
          >
            {assignLoading ? "Asignando..." : "Confirmar Líder"}
          </button>
        </div>
      </div>

      <ConfirmModal
        isOpen={showConfirmModal}
        title={hasLeader ? "Cambiar líder" : "Asignar líder"}
        details={[
          <span key="1">
            {hasLeader ? "¿Cambiar" : "¿Asignar"} a{" "}
            <strong>
              {selectedUser?.nombre} {selectedUser?.apellido}
            </strong>{" "}
            como líder de la colonia <strong>{fullLocation}</strong>?
          </span>,
        ]}
        onConfirm={handleModalConfirm}
        onCancel={() => setShowConfirmModal(false)}
        loading={assignLoading}
      />
    </div>
  );
}

