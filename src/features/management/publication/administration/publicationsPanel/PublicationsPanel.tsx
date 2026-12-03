"use client";

import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import Spinner from "@/components/feedback/Spinner";
import { ErrorCard } from "@/components/feedback/ErrorCard";
import { AdminPanelHeader } from "@/components/layout/AdminPanelHeader";
import { AnimatedList } from "@/components/common/AnimatedList";
import { MarqueeText } from "@/components/common/MarqueeText";
import { SearchInput } from "@/components/forms/SearchInput";
import { CreatePublicationButton } from "@/features/management/publication/administration/createPublication/components/CreatePublicationButton";
import { PublicationCard } from "./PublicationCard";
import { PublicationData } from "@/types/publication.types";
import { usePublications } from "../hooks/usePublications";
import { useListReturn } from "@/features/management/return/shared/hooks/useListReturns";
import { useAuth } from "@/auth/context/AuthContext";
import { SelectField } from "@/components/forms/SelectField";
import { SingleValue } from "react-select";

type RetornoOption = { label: string; value: number };


export function PublicationsPanel() {
  const { user } = useAuth();
  const { returns: retornos } = useListReturn(true);
  const [selectedRetornoId, setSelectedRetornoId] = useState<number | undefined>(undefined);
  
  const { publications, loading, error, refetch } = usePublications(selectedRetornoId);
  const [filteredPublications, setFilteredPublications] = useState<
    PublicationData[]
  >([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  useEffect(() => {
    if (retornos.length === 0) return;
    setSelectedRetornoId((prev) => {
      if (prev && retornos.some((r) => r.codigo === prev)) return prev;
      const userRetornoId = user?.codigo_retorno;
      if (userRetornoId && retornos.some((r) => r.codigo === userRetornoId)) {
        return userRetornoId;
      }
      return retornos[0].codigo;
    });
  }, [retornos, user]);

  useEffect(() => {
    setFilteredPublications(publications);
  }, [publications]);

  const handleSearch = useCallback(
    (query: string) => {
      setSearchQuery(query);
      if (!query) {
        setFilteredPublications(publications);
        return;
      }
      const lowerQuery = query.toLowerCase();
      const filtered = publications.filter(
        (p) =>
          p.titulo?.toLowerCase().includes(lowerQuery) ||
          p.resena?.toLowerCase().includes(lowerQuery) ||
          p.nombre_autor?.toLowerCase().includes(lowerQuery)
      );
      setFilteredPublications(filtered);
    },
    [publications],
  );

  const resetSearch = useCallback(() => {
    handleSearch("");
  }, [handleSearch]);

  const formatRetornoLabel = (r: { anio: number; estado: string }) => {
    const formattedState = r.estado
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");
    return `Caravana ${r.anio} (${formattedState})`;
  };

  return (
    <div className="flex-1 min-h-0 h-full max-h-full flex flex-col w-full overflow-hidden">
      <AdminPanelHeader
        title="Publicaciones"
        count={filteredPublications.length}
        action={
          <CreatePublicationButton
            onRefresh={refetch}
            retornoId={selectedRetornoId}
          />
        }
      >
        <div className="w-full">
          <div className="flex items-center gap-2 sm:gap-3 w-full">
            <div className="flex-1 min-w-0 sm:flex-none sm:w-72 md:w-80 shrink-0 [&_div[class$='-control']]:!min-h-[40px] sm:[&_div[class$='-control']]:!min-h-[50px]">
              <SelectField
                placeholder="Filtrar por retorno..."
                options={retornos.map((r) => ({
                  label: formatRetornoLabel(r),
                  value: r.codigo,
                }))}
                value={
                  selectedRetornoId
                    ? (() => {
                        const found = retornos.find(
                          (r) => r.codigo === selectedRetornoId
                        );
                        return found
                          ? {
                              label: formatRetornoLabel(found),
                              value: selectedRetornoId,
                            }
                          : null;
                      })()
                    : null
                }
                onChange={(option: SingleValue<RetornoOption>) =>
                  setSelectedRetornoId(option?.value)
                }
                formatOptionLabel={(option, { context }) =>
                  context === "value" ? (
                    <MarqueeText text={option.label} speed={30} />
                  ) : (
                    option.label
                  )
                }
                isSearchable={false}
                isClearable
              />
            </div>

            <button
              type="button"
              onClick={() => setShowMobileSearch((prev) => !prev)}
              aria-label="Buscar publicaciones"
              aria-expanded={showMobileSearch}
              className={`sm:hidden relative shrink-0 h-10 w-10 flex items-center justify-center rounded-xl border transition-all cursor-pointer ${
                showMobileSearch || searchQuery.trim()
                  ? "bg-primary text-white border-primary shadow-md"
                  : "bg-white text-text-muted border-gray-300 hover:border-primary/50"
              }`}
            >
              <MagnifyingGlassIcon className="w-5 h-5" />
              {!showMobileSearch && searchQuery.trim() && (
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-secondary" />
              )}
            </button>

            <div className="hidden sm:block sm:flex-1 lg:max-w-md">
              <SearchInput
                placeholder="Buscar por título, autor..."
                onSearch={handleSearch}
                value={searchQuery}
                loading={loading}
                minLength={1}
                debounceTime={0}
                className="[&_input]:h-[48px]"
              />
            </div>
          </div>

          <AnimatePresence>
            {showMobileSearch && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.18, ease: "easeInOut" }}
                className="sm:hidden overflow-hidden pt-2.5"
              >
                <SearchInput
                  placeholder="Buscar por título, autor..."
                  onSearch={handleSearch}
                  value={searchQuery}
                  loading={loading}
                  minLength={1}
                  debounceTime={0}
                  className="[&_input]:h-10 [&_input]:py-2"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </AdminPanelHeader>

      <main className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden -mt-36 pt-40 sm:-mt-32 sm:pt-36 px-4 pb-4 sm:px-6 sm:pb-6 md:px-8 md:pb-8 space-y-6">
        {loading && (
          <div className="flex items-center justify-center py-12">
            <div className="flex items-center space-x-3 text-primary">
              <Spinner size="lg" />
              <span className="font-medium">Cargando publicaciones...</span>
            </div>
          </div>
        )}

        {error && <ErrorCard message={error} onRetry={() => refetch()} />}

        {!loading && !error && (
          <div className="mx-auto max-w-7xl">
            <AnimatedList
              items={filteredPublications}
              keyExtractor={(pub) => pub.codigo.toString()}
              containerClassName="grid grid-cols-1 gap-4 w-full min-w-0"
              emptyMessage={
                publications.length > 0
                  ? "No se encontraron publicaciones que coincidan con tu búsqueda."
                  : "No hay publicaciones registradas actualmente."
              }
              onEmptyActionClick={
                publications.length > 0 ? resetSearch : undefined
              }
              emptyActionLabel={
                publications.length > 0
                  ? "Ver todas las publicaciones"
                  : undefined
              }
              renderItem={(pub, index) => (
                <PublicationCard publication={pub} index={index} />
              )}
            />
          </div>
        )}
      </main>
    </div>
  );
}
