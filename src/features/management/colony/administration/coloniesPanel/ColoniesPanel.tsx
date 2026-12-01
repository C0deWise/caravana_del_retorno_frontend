"use client";

import { useMemo, useState, useEffect, useCallback } from "react";
import Spinner from "@/components/feedback/Spinner";
import { AnimatedList } from "@/components/common/AnimatedList";
import { SearchInput } from "@/components/forms/SearchInput";
import HorizontalSeparator from "@/components/layout/HorizontalSeparator";
import { useListColonies } from "../../hooks/useListColonies";
import { ColonyCard } from "./ColonyCard";
import { CreateColonyButton } from "../createColony/components/CreateColonyButton";
import type { ColonyData } from "@/types/colony.types";
import { sortColonies } from "../../utils/colony-sorter";

export function ColoniesPanel() {
  const { colonies, loading, error, refetch } = useListColonies(true);
  const [filteredColonies, setFilteredColonies] = useState<ColonyData[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const sortedColonies = useMemo(() => sortColonies(colonies), [colonies]);

  useEffect(() => {
    setFilteredColonies(sortedColonies);
  }, [sortedColonies]);

  const handleSearch = useCallback(
    (query: string) => {
      setSearchQuery(query);
      if (!query) {
        setFilteredColonies(sortedColonies);
        return;
      }
      const lowerQuery = query.toLowerCase();
      const filtered = sortedColonies.filter(
        (c) =>
          c.ciudad?.toLowerCase().includes(lowerQuery) ||
          c.pais?.toLowerCase().includes(lowerQuery) ||
          c.departamento?.toLowerCase().includes(lowerQuery),
      );
      setFilteredColonies(filtered);
    },
    [sortedColonies],
  );

  const resetSearch = useCallback(() => {
    handleSearch("");
  }, [handleSearch]);

  return (
    <div className="flex-1 min-h-0 h-full max-h-full flex flex-col w-full overflow-hidden">
      <div className="shrink-0 relative z-20 px-4 pt-6 sm:px-6 sm:pt-4 md:px-8 md:pt-5">
        <header className="relative p-4 sm:p-5 md:p-6 rounded-2xl bg-white/75 backdrop-blur-md border border-white/70 shadow-md">
          {/* Pill flotante de registros en móvil */}
          <span className="sm:hidden absolute -top-4 -right-2 inline-flex items-center px-2.5 py-0.5 rounded-full bg-white border border-secondary/30 text-secondary text-[11px] font-bold shadow-sm">
            {filteredColonies.length}{" "}
            {filteredColonies.length === 1 ? "registro" : "registros"}
          </span>

          {/* Móvil (< sm): Izquierda (Administración + Colonias), Derecha (Botón ocupando la altura) */}
          <div className="flex sm:hidden items-stretch justify-between gap-3">
            <div className="flex flex-col justify-center min-w-0">
              <span className="text-[11px] font-semibold text-text-muted uppercase tracking-wider leading-none mb-1">
                Administración
              </span>
              <h1 className="text-2xl font-black text-primary leading-none">
                Colonias
              </h1>
            </div>

            <div className="flex shrink-0">
              <CreateColonyButton onRefresh={refetch} />
            </div>
          </div>

          {/* Tablet y Desktop (sm+): Título + pill en la misma línea de Colonias */}
          <div className="hidden sm:flex items-center justify-between gap-4">
            <div className="min-w-0">
              <span className="text-xs font-semibold text-text-muted uppercase tracking-wider block">
                Administración
              </span>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-black text-primary leading-tight">
                  Colonias
                </h1>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-secondary/10 text-secondary text-sm font-bold shrink-0">
                  {filteredColonies.length}{" "}
                  {filteredColonies.length === 1 ? "registro" : "registros"}
                </span>
              </div>
            </div>

            <div className="shrink-0">
              <CreateColonyButton onRefresh={refetch} />
            </div>
          </div>

          <div className="h-1 w-full rounded-full overflow-hidden my-3.5">
            <HorizontalSeparator />
          </div>

          <div className="w-full lg:max-w-md">
            <SearchInput
              placeholder="Buscar por ciudad, departamento o país..."
              onSearch={handleSearch}
              value={searchQuery}
              loading={loading}
              minLength={1}
              debounceTime={0}
            />
          </div>
        </header>
      </div>

      <main className="flex-1 min-h-0 overflow-y-auto -mt-36 pt-40 sm:-mt-44 sm:pt-48 px-4 pb-4 sm:px-6 sm:pb-6 md:px-8 md:pb-8 space-y-6">
        {loading && (
          <div className="flex items-center justify-center py-12">
            <div className="flex items-center space-x-3 text-primary">
              <Spinner size="sm" />
              <span className="font-medium">Cargando colonias...</span>
            </div>
          </div>
        )}

        {error && (
          <div className="flex justify-center py-6">
            <div className="bg-red-50 border border-red-200 text-red-600 rounded-2xl p-6 text-center w-full max-w-md shadow-sm">
              <p className="font-bold mb-1.5">Error de conexión</p>
              <p className="text-sm opacity-90">{error}</p>
              <button
                type="button"
                onClick={() => refetch()}
                className="mt-4 bg-accent-red text-white px-5 py-2 rounded-xl text-sm font-semibold hover:brightness-110 transition-all cursor-pointer"
              >
                Reintentar
              </button>
            </div>
          </div>
        )}

        {!loading && !error && (
          <div className="mx-auto max-w-7xl">
            <AnimatedList
              items={filteredColonies}
              keyExtractor={(colony) => colony.codigo}
              containerClassName="grid gap-3.5 sm:gap-4 w-full"
              emptyMessage={
                colonies.length > 0
                  ? "No se encontraron colonias que coincidan con tu búsqueda."
                  : "No hay colonias registradas actualmente."
              }
              onEmptyActionClick={colonies.length > 0 ? resetSearch : undefined}
              emptyActionLabel={
                colonies.length > 0 ? "Ver todas las colonias" : undefined
              }
              renderItem={(colony, index) => (
                <ColonyCard colony={colony} index={index} onRefresh={refetch} />
              )}
            />
          </div>
        )}
      </main>
    </div>
  );
}
