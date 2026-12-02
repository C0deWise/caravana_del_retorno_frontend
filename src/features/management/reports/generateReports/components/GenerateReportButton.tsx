"use client";

import { useState } from "react";
import { DocumentTextIcon } from "@heroicons/react/24/solid";
import { FrostedModal } from "@/components/feedback/FrostedModal";
import { GenerateReportModalForm } from "./GenerateReportModalForm";

interface GenerateReportButtonProps {
    readonly retornoId: number;
    readonly retornoAnio: number;
}

export function GenerateReportButton({ retornoId, retornoAnio }: GenerateReportButtonProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleClose = () => {
        setIsModalOpen(false);
    };

    return (
        <>
            <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-primary text-text-inverse hover:opacity-90 rounded-xl text-sm font-semibold transition-all shadow-md active:scale-95 cursor-pointer"
                title={`Generar Reporte - Retorno ${retornoAnio}`}
            >
                <DocumentTextIcon className="w-5 h-5" />
                <span>Reportes</span>
            </button>

            <FrostedModal
                isOpen={isModalOpen}
                onClose={handleClose}
                title="Generar Reporte"
                subtitle={`Retorno ${retornoAnio}`}
                maxWidth="max-w-md"
            >
                <GenerateReportModalForm
                    retornoId={retornoId}
                    retornoAnio={retornoAnio}
                    onCancel={handleClose}
                />
            </FrostedModal>
        </>
    );
}
