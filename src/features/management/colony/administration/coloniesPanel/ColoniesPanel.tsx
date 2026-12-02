"use client";

import { useMemo, useState, useEffect, useCallback } from "react";
import Spinner from "@/components/feedback/Spinner";
import { ErrorCard } from "@/components/feedback/ErrorCard";
import { AnimatedList } from "@/components/common/AnimatedList";
import { SearchInput } from "@/components/forms/SearchInput";
import { AdminPanelHeader } from "@/components/layout/AdminPanelHeader";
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
      <AdminPanelHeader
        title="Colonias"
        count={filteredColonies.length}
        action={<CreateColonyButton onRefresh={refetch} />}
      >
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
      </AdminPanelHeader>

      <main className="flex-1 min-h-0 overflow-y-auto -mt-36 pt-40 sm:-mt-44 sm:pt-48 px-4 pb-4 sm:px-6 sm:pb-6 md:px-8 md:pb-8 space-y-6">
        {loading && (
          <div className="flex items-center justify-center py-12">
            <div className="flex items-center space-x-3 text-primary">
              <Spinner size="sm" />
              <span className="font-medium">Cargando colonias...</span>
            </div>
          </div>
        )}

        {error && <ErrorCard message={error} onRetry={() => refetch()} />}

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
