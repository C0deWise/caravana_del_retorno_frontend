"use client";

import { useState, forwardRef, useImperativeHandle, useEffect } from "react";
import { useCreateRetorno } from "../hooks/useCreateRetorno";
import { ConfirmModal } from "@/components/feedback/confirmModal";
import { useToast } from "@/components/feedback/Toast";
import { SelectField } from "@/components/forms/SelectField";
import HorizontalSeparator from "@/components/layout/HorizontalSeparator";

const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: 21 }, (_, i) => CURRENT_YEAR + i);

interface CreateRetornoModalFormProps {
  readonly onSuccess?: () => void;
  readonly onCancel?: () => void;
}

export const CreateRetornoModalForm = forwardRef<
  { reset: () => void },
  CreateRetornoModalFormProps
>(function CreateRetornoModalForm({ onSuccess, onCancel }, ref) {
  const { createRetorno, loading, error, resetState } = useCreateRetorno();
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    if (error) {
      showToast(error, "error");
      onCancel?.();
    }
  }, [error, showToast, onCancel]);

  useImperativeHandle(ref, () => ({
    reset: () => {
      setSelectedYear(null);
      resetState();
    },
  }));

  const handleYearChange = (
    option: { value: string; label: string } | null,
  ) => {
    resetState();
    setSelectedYear(option ? Number.parseInt(option.value) : null);
  };

  const yearOptions = YEARS.map((year) => ({
    value: year.toString(),
    label: year.toString(),
  }));

  const handleOpenConfirm = () => {
    if (!selectedYear) return;
    setShowConfirmModal(true);
  };

  const handleConfirm = async () => {
    if (!selectedYear) return;

    const response = await createRetorno({
      anio: selectedYear,
      estado: "activo",
    });

    setShowConfirmModal(false);

    if (response) {
      setSelectedYear(null);
      showToast(`¡Retorno ${selectedYear} creado con éxito!`, "success");
      onSuccess?.();
    }
  };

  return (
    <div>
      <div className="h-1 w-full rounded-full overflow-hidden mb-4">
        <HorizontalSeparator />
      </div>
      <div className="space-y-3">
        <SelectField
          label="Año del Retorno"
          instanceId="create-retorno-year-select"
          inputId="create-retorno-year-select-input"
          options={yearOptions}
          value={
            yearOptions.find((opt) => opt.value === selectedYear?.toString()) ||
            null
          }
          onChange={handleYearChange}
          placeholder="Seleccionar año"
          isSearchable={false}
          isClearable
          openMenuOnFocus={false}
        />

        <div className="pt-1">
          <button
            type="button"
            onClick={handleOpenConfirm}
            disabled={!selectedYear || loading}
            className="w-full bg-secondary hover:bg-secondary/90 text-white font-medium py-2.5 px-6 rounded-xl transition-all shadow-lg shadow-secondary/20 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {loading ? "Creando..." : "Crear Retorno"}
          </button>
        </div>
      </div>

      <ConfirmModal
        isOpen={showConfirmModal}
        title="Crear Retorno"
        details={[
          `¿Estás seguro de crear el retorno para el año ${selectedYear}?`,
        ]}
        onConfirm={handleConfirm}
        onCancel={() => setShowConfirmModal(false)}
        loading={loading}
      />
    </div>
  );
});
