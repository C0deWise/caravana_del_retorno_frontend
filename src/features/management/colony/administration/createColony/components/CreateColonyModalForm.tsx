"use client";

import { useState, useMemo, forwardRef, useImperativeHandle, useEffect } from "react";
import { useCreateColony } from "../hooks/useCreateColony";
import type { ColonyData } from "@/types/colony.types";
import {
  getDepartments,
  getCitiesByDepartmentName,
} from "@/constants/countries";
import type { City } from "@/constants/countries";
import CountrySelect from "@/components/forms/CountrySelect";
import { ConfirmModal } from "@/components/feedback/confirmModal";
import { SelectField } from "@/components/forms/SelectField";
import { ExpandableContent } from "@/components/layout/ExpandableContent";
import HorizontalSeparator from "@/components/layout/HorizontalSeparator";
import { useToast } from "@/components/feedback/Toast";

type SelectOption = {
  value: string;
  label: string;
};

interface CreateColonyModalFormProps {
  readonly onSuccess?: () => void;
  readonly onCancel?: () => void;
}

export const CreateColonyModalForm = forwardRef<
  { reset: () => void },
  CreateColonyModalFormProps
>(function CreateColonyModalForm({ onSuccess, onCancel }, ref) {
  const { createColony, resetError, loading, error } = useCreateColony();
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [cities, setCities] = useState<City[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    if (error) {
      showToast(error, "error");
      onCancel?.();
    }
  }, [error, showToast, onCancel]);

  const [coloniaData, setColoniaData] = useState<ColonyData>({
    codigo: 0,
    pais: "Colombia",
    departamento: null,
    ciudad: null,
    lider: 0,
  });

  useImperativeHandle(ref, () => ({
    reset: () => {
      setColoniaData({
        codigo: 0,
        pais: "Colombia",
        departamento: null,
        ciudad: null,
        lider: 0,
      });
      setCities([]);
      resetError();
    },
  }));

  const departments = useMemo(() => {
    if (coloniaData.pais === "Colombia") {
      return getDepartments();
    }
    return [];
  }, [coloniaData.pais]);

  const departmentOptions = useMemo(
    () => departments.map((dept) => ({ value: dept.name, label: dept.name })),
    [departments],
  );

  const cityOptions = useMemo(
    () => cities.map((city) => ({ value: city.name, label: city.name })),
    [cities],
  );

  const handlePaisChange = (pais: string) => {
    resetError();
    setColoniaData({
      codigo: 0,
      pais: pais,
      departamento: null,
      ciudad: null,
      lider: 0,
    });
    setCities([]);
  };

  const handleDepartamentoChange = (option: SelectOption | null) => {
    resetError();
    const departamento = option?.value || null;
    setColoniaData((prev) => ({
      ...prev,
      departamento: departamento,
      ciudad: null,
    }));

    if (departamento) {
      const ciudades = getCitiesByDepartmentName(departamento);
      setCities(ciudades);
    } else {
      setCities([]);
    }
  };

  const handleMunicipioChange = (option: SelectOption | null) => {
    resetError();
    const municipio = option?.value || null;
    setColoniaData((prev) => ({ ...prev, ciudad: municipio }));
  };

  const handleOpenConfirm = () => {
    if (!coloniaData.pais) return;
    if (coloniaData.pais === "Colombia") {
      if (!coloniaData.departamento || !coloniaData.ciudad) return;
    }
    setShowConfirmModal(true);
  };

  const handleConfirm = async () => {
    const response = await createColony(coloniaData);
    setShowConfirmModal(false);
    
    if (response) {
      setColoniaData({
        codigo: 0,
        pais: "Colombia",
        departamento: null,
        ciudad: null,
        lider: 0,
      });
      setCities([]);
      const locationName = coloniaData.pais === "Colombia" 
        ? `${coloniaData.ciudad}` 
        : coloniaData.pais;
      showToast(`¡Colonia en ${locationName} creada con éxito!`, "success");

      onSuccess?.();
    }
  };

  const handleCancel = () => {
    onCancel?.();
  };

  return (
    <div className="space-y-3.5 sm:space-y-5">
      <div className="h-1 w-full rounded-full overflow-hidden">
        <HorizontalSeparator />
      </div>

      <div className="space-y-4 sm:space-y-5">
        {/* País */}
        <CountrySelect
          value={coloniaData.pais}
          onChange={handlePaisChange}
          instanceId="create-colony-country-select-modal"
          inputId="create-colony-country-select-input-modal"
          openMenuOnFocus={false}
        />

        {/* Departamento - Solo para Colombia */}
        <ExpandableContent
          isOpen={coloniaData.pais === "Colombia"}
          onAnimatingChange={setIsAnimating}
        >
          <SelectField
            label="Departamento"
            instanceId="create-colony-department-select-modal"
            inputId="create-colony-department-select-input-modal"
            options={departmentOptions}
            value={
              departmentOptions.find(
                (opt) => opt.value === coloniaData.departamento,
              ) || null
            }
            onChange={handleDepartamentoChange}
            placeholder="Seleccione un departamento"
            isSearchable
            isClearable
            isDisabled={isAnimating}
            openMenuOnFocus={false}
            noOptionsMessage={() => "No se encontraron departamentos"}
          />
        </ExpandableContent>

        {/* Municipio */}
        <ExpandableContent
          isOpen={!!coloniaData.departamento}
          onAnimatingChange={setIsAnimating}
          className="space-y-6"
        >
          <SelectField
            label="Municipio"
            instanceId="create-colony-city-select-modal"
            inputId="create-colony-city-select-input-modal"
            options={cityOptions}
            value={
              cityOptions.find((opt) => opt.value === coloniaData.ciudad) ||
              null
            }
            onChange={handleMunicipioChange}
            placeholder="Seleccione un municipio"
            isSearchable
            isClearable
            isDisabled={isAnimating || cities.length === 0}
            openMenuOnFocus={false}
            noOptionsMessage={() => "No se encontraron municipios"}
          />
        </ExpandableContent>

        <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
          <button
            type="button"
            onClick={handleCancel}
            className="w-full sm:flex-1 py-3 rounded-xl font-medium border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 transition-all cursor-pointer"
          >
            Cancelar
          </button>

          <button
            type="button"
            onClick={handleOpenConfirm}
            disabled={
              loading ||
              !coloniaData.pais ||
              (coloniaData.pais === "Colombia" &&
                (!coloniaData.departamento || !coloniaData.ciudad))
            }
            className="w-full sm:flex-1 py-3 rounded-xl font-medium bg-secondary hover:bg-secondary/90 text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-secondary/20 cursor-pointer"
          >
            {loading ? "Creando..." : "Crear Colonia"}
          </button>
        </div>
      </div>

      <ConfirmModal
        isOpen={showConfirmModal}
        title="Crear Colonia"
        details={[
          <span key="msg">
            ¿Estás seguro de crear la colonia{" "}
            <strong>
              {coloniaData.pais === "Colombia"
                ? `${coloniaData.ciudad}, ${coloniaData.departamento}, ${coloniaData.pais}`
                : coloniaData.pais}
            </strong>{" "}
            ?
          </span>,
        ]}
        onConfirm={handleConfirm}
        onCancel={() => setShowConfirmModal(false)}
        loading={loading}
      />
    </div>
  );
});

