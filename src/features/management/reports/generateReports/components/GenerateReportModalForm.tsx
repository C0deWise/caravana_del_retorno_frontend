"use client";

import { useEffect, useMemo, useState } from "react";
import { useAuth } from "@/auth/context/AuthContext";
import { ReportType, ReportParams } from "../types/report.types";
import { UseGenerateReport } from "../hooks/useGenerateReport";
import { useListColonies } from "@/features/management/colony/hooks/useListColonies";
import { ColonyData } from "@/types/colony.types";
import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/solid";
import { SelectField } from "@/components/forms/SelectField";
import { useToast } from "@/components/feedback/Toast";
import HorizontalSeparator from "@/components/layout/HorizontalSeparator";

interface GenerateReportModalFormProps {
    readonly retornoId: number;
    readonly retornoAnio: number;
    readonly onCancel?: () => void;
}

export function GenerateReportModalForm({ retornoId, retornoAnio, onCancel }: GenerateReportModalFormProps) {
    const { user, effectiveRole } = useAuth();
    const isAdmin = effectiveRole === "admin";
    const { showToast } = useToast();

    const [reportType, setReportType] = useState<ReportType>("general");
    const [selectedColony, setSelectedColony] = useState<number | null>(
        isAdmin ? null : (user?.codigo_colonia ?? null)
    );
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    const { listColonies, colonies, loading: loadingColonies } = useListColonies();
    const { generateReport, loading: loadingReport } = UseGenerateReport();

    const loading = loadingColonies || loadingReport;
    const userColony = colonies.find(c => c.codigo === selectedColony);

    useEffect(() => {
        if (reportType === "colony") {
            listColonies();
        }
    }, [reportType, listColonies]);

    useEffect(() => {
        return () => {
            if (previewUrl) URL.revokeObjectURL(previewUrl);
        };
    }, [previewUrl]);



    const formatColonyLabel = (c: ColonyData): string => {
        return c.pais === "Colombia"
            ? `${c.ciudad}, ${c.departamento}, ${c.pais}`
            : `${c.pais}`;
    };

    const handleGenerate = async () => {
        if (previewUrl) URL.revokeObjectURL(previewUrl);

        let params: ReportParams;

        if (reportType === "colony") {
            if (!selectedColony) return;
            params = { type: "colony", returnId: retornoId, colonyId: selectedColony };
        } else {
            params = { type: "general", returnId: retornoId };
        }

        try {
            const blob = await generateReport(params);
            if (!blob) return;
            const url = URL.createObjectURL(blob);
            setPreviewUrl(url);
        } catch {
            onCancel?.();
            
            let customMessage = `Aún no hay nadie registrado para el Retorno ${retornoAnio}.`;
            if (reportType === "colony") {
                const colonyName = userColony ? formatColonyLabel(userColony) : "seleccionada";
                customMessage = `La colonia ${colonyName} no tiene a nadie registrado para el Retorno ${retornoAnio}.`;
            }
            
            showToast(customMessage, "error");
        }
    };

    const colonyOptions = useMemo(() => {
        return colonies.map((c) => ({
            value: c.codigo.toString(),
            label: formatColonyLabel(c),
        }));
    }, [colonies]);

    const handleOpenFullscreen = () => {
        if (previewUrl) {
            window.open(previewUrl, "_blank");
        }
    };

    const getSubtitleText = () => {
        if (isAdmin) {
            return "Selecciona el tipo de reporte que deseas generar.";
        }
        if (userColony) {
            return `Genera el reporte de tu colonia: ${formatColonyLabel(userColony)}`;
        }
        return "Genera el reporte de tu colonia";
    };

    return (
        <div className="flex flex-col max-h-[75vh]">
            <div className="h-1 w-full rounded-full overflow-hidden mb-4 shrink-0">
                <HorizontalSeparator />
            </div>

            {!isAdmin && (
                <p className="text-sm text-text-muted mb-4">
                    {getSubtitleText()}
                </p>
            )}

            <div className="space-y-4 mb-4">
                {isAdmin && (
                    <SelectField
                        label="Tipo de reporte"
                        instanceId="report-type-select"
                        inputId="report-type"
                        options={[
                            { value: "general", label: "Asistencia general" },
                            { value: "colony", label: "Asistencia por colonia" },
                        ]}
                        value={
                            reportType === "general"
                                ? { value: "general", label: "Asistencia general" }
                                : { value: "colony", label: "Asistencia por colonia" }
                        }
                        onChange={(option) => {
                            if (option?.value) {
                                setReportType(option.value as ReportType);
                                setSelectedColony(null);
                                setPreviewUrl(null);
                            }
                        }}
                        isSearchable={false}
                    />
                )}

                {isAdmin && reportType === "colony" && (
                    <SelectField
                        label="Colonia"
                        instanceId="report-colony-select"
                        inputId="report-colony-select-input"
                        options={colonyOptions}
                        value={colonyOptions.find((opt) => opt.value === selectedColony?.toString()) || null}
                        onChange={(option) => {
                            setSelectedColony(option ? Number.parseInt(option.value) : null);
                            setPreviewUrl(null);
                        }}
                        placeholder={loadingColonies ? "Cargando colonias..." : "Buscar colonia..."}
                        isLoading={loadingColonies}
                        isSearchable
                        isClearable
                    />
                )}
            </div>

            <div className="mb-2">
                <button
                    type="button"
                    onClick={() => void handleGenerate()}
                    disabled={
                        (isAdmin && reportType === "colony" && !selectedColony) ||
                        loading
                    }
                    className="w-full bg-secondary hover:bg-secondary/90 text-white font-medium py-2.5 px-6 rounded-xl transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                    {loadingReport ? "Generando..." : "Generar reporte"}
                </button>
            </div>

            {previewUrl && (
                <div className="mt-4 w-full flex-1 flex flex-col rounded-xl border border-gray-200 bg-white/80 overflow-hidden min-h-[40vh]">
                    <div className="bg-white/90 px-4 py-2.5 border-b border-gray-200 flex justify-between items-center">
                        <span className="text-sm font-semibold text-text-muted">Vista previa</span>
                        <button
                            type="button"
                            onClick={handleOpenFullscreen}
                            className="flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary/80 transition-colors cursor-pointer"
                            title="Abrir en pantalla completa (nueva pestaña)"
                        >
                            <ArrowTopRightOnSquareIcon className="w-4 h-4" />
                            <span>Pantalla Completa</span>
                        </button>
                    </div>
                    <iframe
                        src={previewUrl}
                        className="w-full h-full flex-1 bg-white"
                        title="Vista previa del reporte"
                    />
                </div>
            )}
        </div>
    );
}
