"use client";

import React, { useMemo, useState } from "react";
import { Search, Check } from "lucide-react";
import type { GroupBase, OptionsOrGroups } from "react-select";
import { FrostedModal } from "@/components/feedback/FrostedModal";

interface SelectSearchModalProps<Option, Group extends GroupBase<Option>> {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly title: string;
  readonly options?: OptionsOrGroups<Option, Group>;
  readonly selectedOption: Option | null;
  readonly onSelect: (option: Option | null) => void;
  readonly isClearable?: boolean;
  readonly isLoading?: boolean;
  readonly onSearchChange?: (query: string) => void;
  readonly emptyMessage?: string;
  readonly getLabel: (option: Option) => string;
  readonly getValue: (option: Option) => string;
}

function isGroupOption<Option, Group extends GroupBase<Option>>(
  item: Option | Group
): item is Group {
  return typeof item === "object" && item !== null && "options" in item && Array.isArray((item as Group).options);
}

export function SelectSearchModal<Option, Group extends GroupBase<Option>>({
  isOpen,
  onClose,
  title,
  options = [],
  selectedOption,
  onSelect,
  isClearable = false,
  isLoading = false,
  onSearchChange,
  emptyMessage = "Sin opciones",
  getLabel,
  getValue,
}: SelectSearchModalProps<Option, Group>) {
  const [query, setQuery] = useState("");

  const normalizedGroups = useMemo(() => {
    const q = query.trim().toLowerCase();

    const groups: { label?: string; options: Option[] }[] = [];
    let flatBuffer: Option[] = [];

    for (const item of options) {
      if (isGroupOption(item)) {
        if (flatBuffer.length > 0) {
          groups.push({ options: flatBuffer });
          flatBuffer = [];
        }
        const filtered = q
          ? item.options.filter((opt) => getLabel(opt).toLowerCase().includes(q))
          : item.options;
        if (filtered.length > 0) {
          groups.push({ label: item.label, options: [...filtered] });
        }
      } else {
        if (!q || getLabel(item).toLowerCase().includes(q)) {
          flatBuffer.push(item);
        }
      }
    }

    if (flatBuffer.length > 0) {
      groups.push({ options: flatBuffer });
    }

    return groups;
  }, [options, query, getLabel]);

  const selectedVal = selectedOption ? getValue(selectedOption) : null;
  const totalCount = normalizedGroups.reduce((acc, g) => acc + g.options.length, 0);

  const handleClose = () => {
    setQuery("");
    onClose();
  };

  const handlePick = (option: Option | null) => {
    onSelect(option);
    setQuery("");
    onClose();
  };

  return (
    <FrostedModal isOpen={isOpen} onClose={handleClose} title={title} maxWidth="max-w-md">
      <div className="space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              const val = e.target.value;
              setQuery(val);
              onSearchChange?.(val);
            }}
            placeholder="Escribir para buscar..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 bg-white text-sm text-gray-900 outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
          />
        </div>

        <div className="max-h-72 overflow-y-auto pr-1 space-y-1">
          {normalizedGroups.map((group, gIdx) => (
            <React.Fragment key={group.label || `group-${gIdx}`}>
              {gIdx > 0 && (
                <div className="py-1.5 flex items-center justify-center">
                  <div className="h-[1.5px] w-full rounded-full bg-gradient-to-r from-primary/20 via-primary/50 to-primary/20" />
                </div>
              )}
              {group.options.map((opt) => {
                const val = getValue(opt);
                const lbl = getLabel(opt);
                const isSelected = selectedVal !== null && val === selectedVal;

                return (
                  <button
                    key={val}
                    type="button"
                    onClick={() => handlePick(opt)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm text-left transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-primary/10 text-primary font-semibold"
                        : "hover:bg-gray-100 text-gray-800"
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      {isSelected && <Check className="w-4 h-4 shrink-0" />}
                      <span className="truncate">{lbl}</span>
                    </span>
                  </button>
                );
              })}
            </React.Fragment>
          ))}

          {isLoading ? (
            <p className="text-center text-sm text-primary py-6 animate-pulse">
              Buscando...
            </p>
          ) : totalCount === 0 && onSearchChange && query.trim().length < 2 ? (
            <p className="text-center text-sm text-gray-500 py-6">
              Escribe al menos 2 caracteres para buscar.
            </p>
          ) : (
            totalCount === 0 && (
              <p className="text-center text-sm text-gray-500 py-6">{emptyMessage}</p>
            )
          )}
        </div>

        {isClearable && selectedOption && (
          <button
            type="button"
            onClick={() => handlePick(null)}
            className="w-full py-2.5 rounded-xl border border-gray-300 bg-white text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
          >
            Limpiar selección
          </button>
        )}
      </div>
    </FrostedModal>
  );
}
