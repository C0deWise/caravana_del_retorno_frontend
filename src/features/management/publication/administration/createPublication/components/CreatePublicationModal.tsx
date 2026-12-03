"use client";

import { useState } from "react";
import { useAuth } from "@/auth/context/AuthContext";
import { useCreatePublication } from "../hooks/useCreatePublication";
import { FrostedModal } from "@/components/feedback/FrostedModal";
import HorizontalSeparator from "@/components/layout/HorizontalSeparator";
import { useLocalMultimedia } from "../hooks/useLocalMultimedia";
import Spinner from "@/components/feedback/Spinner";
import { PublicationBasicInfo } from "./PublicationBasicInfo";
import { PublicationMultimediaList } from "./PublicationMultimediaList";
import { MultimediaSelectionModal } from "./MultimediaSelectionModal";
import { MultimediaCardUploadState } from "./MultimediaCard";
import { PhotoIcon } from "@heroicons/react/24/outline";

interface CreatePublicationModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly onRefresh?: () => void;
  readonly fixedRetornoId?: number;
}

export function CreatePublicationModal({ isOpen, onClose, onRefresh, fixedRetornoId }: CreatePublicationModalProps) {
  const { user } = useAuth();
  const { createPublication, isLoading: isCreating, error: createError } = useCreatePublication();

  const [titulo, setTitulo] = useState("");
  const [resena, setResena] = useState("");
  const [success, setSuccess] = useState(false);
  const [isMultimediaModalOpen, setIsMultimediaModalOpen] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const { items, addFiles, remove, clear } = useLocalMultimedia();

  const resetForm = () => {
    setTitulo("");
    setResena("");
    setSuccess(false);
    setUploadProgress(0);
    clear();
  };

  const handleClose = () => {
    if (isMultimediaModalOpen) return;
    if (!isCreating) {
      resetForm();
      onClose();
    }
  };

  const onCompleteSuccess = () => {
    setSuccess(true);
    if (onRefresh) onRefresh();
    setTimeout(() => {
      handleClose();
    }, 2000);
  };

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;

    const codigoAutor = user.id;
    const codigoRetorno = fixedRetornoId ?? user.codigo_retorno ?? 0;

    try {
      await createPublication({
        titulo,
        resena,
        autor: codigoAutor,
        retorno_id: codigoRetorno,
        archivos: items.map(it => it.file),
      }, (percentage) => {
        setUploadProgress(percentage);
      });

      onCompleteSuccess();
    } catch (err) {
      console.error(err);
    }
  };

  const isLoading = isCreating;

  let currentStatus: "uploading" | "success" | "idle" = "idle";
  if (isCreating) {
    currentStatus = "uploading";
  } else if (success) {
    currentStatus = "success";
  }

  const uploadStates = items.reduce((acc, it) => {
    acc[it.id] = {
      status: currentStatus,
      progress: uploadProgress
    };
    return acc;
  }, {} as Record<string, MultimediaCardUploadState>);

  const submitButtonText = isCreating ? "Publicando..." : "Publicar";

  return (
    <>
      <FrostedModal
        isOpen={isOpen}
        onClose={handleClose}
        title="Crear Nueva Publicación"
        subtitle="Completa la información y adjunta archivos multimedia."
        maxWidth="max-w-2xl"
      >
        <div className="h-1 w-full rounded-full overflow-hidden mb-4">
          <HorizontalSeparator />
        </div>

        {success ? (
          <div className="rounded-xl bg-accent-green/10 p-6 text-center text-accent-green border border-accent-green/20">
            <div className="text-lg font-bold">¡Publicación creada exitosamente!</div>
            {items.length > 0 && (
              <div className="text-sm mt-2">
                Los archivos multimedia también han sido subidos.
              </div>
            )}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <PublicationBasicInfo
              titulo={titulo}
              setTitulo={setTitulo}
              resena={resena}
              setResena={setResena}
              isLoading={isLoading}
            />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-1">
              <div className="flex flex-col">
                <span className="text-sm font-bold text-text">Archivos Seleccionados</span>
                <span className="text-xs text-text-muted">{items.length} archivo(s)</span>
              </div>
              <button
                type="button"
                onClick={() => setIsMultimediaModalOpen(true)}
                disabled={isLoading}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-white font-semibold hover:opacity-90 shadow-md transition-all text-sm disabled:opacity-50 cursor-pointer active:scale-95"
              >
                <PhotoIcon className="w-5 h-5" />
                Adjuntar archivos
              </button>
            </div>

            <PublicationMultimediaList
              items={items}
              remove={remove}
              uploadStates={uploadStates}
            />

            {createError && (
              <p className="text-sm text-accent-red font-medium bg-accent-red/10 p-3 rounded-xl">
                {createError}
              </p>
            )}

            <div className="pt-1">
              <button
                type="submit"
                disabled={isLoading || !titulo.trim() || !resena.trim()}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-secondary px-6 py-3 text-sm sm:text-base font-medium text-white shadow-md hover:bg-secondary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer active:scale-[0.99]"
              >
                {isLoading && <Spinner size="sm" className="text-white" />}
                {submitButtonText}
              </button>
            </div>
          </form>
        )}
      </FrostedModal>

      <MultimediaSelectionModal
        isOpen={isMultimediaModalOpen}
        onClose={() => setIsMultimediaModalOpen(false)}
        onFilesSelected={addFiles}
        items={items}
      />
    </>
  );
}
