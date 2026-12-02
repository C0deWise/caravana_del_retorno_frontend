"use client";

import { useMemo } from "react";
import Spinner from "@/components/feedback/Spinner";
import { ErrorCard } from "@/components/feedback/ErrorCard";
import { AnimatedList } from "@/components/common/AnimatedList";
import { AdminPanelHeader } from "@/components/layout/AdminPanelHeader";
import { useListReturn } from "../../shared/hooks/useListReturns";
import { RetornoCard } from "./RetornoCard";
import { CreateRetornoButton } from "../../createReturn/components/CreateRetornoButton";

export function RetornosPanel() {
  const { returns, loading, error, refetch } = useListReturn(true);
  const sortedReturns = useMemo(() => {
    return [...returns].sort((a, b) => {
      const aIsActive = a.estado.toLowerCase() === "activo" || a.estado.toLowerCase() === "en_curso";
      const bIsActive = b.estado.toLowerCase() === "activo" || b.estado.toLowerCase() === "en_curso";

      if (aIsActive && !bIsActive) return -1;
      if (!aIsActive && bIsActive) return 1;

      return b.anio - a.anio;
    });
  }, [returns]);

  return (
    <div className="flex-1 min-h-0 h-full max-h-full flex flex-col w-full overflow-hidden">
      <AdminPanelHeader
        title="Retornos"
        count={sortedReturns.length}
        action={<CreateRetornoButton onRefresh={refetch} />}
      />

      <main className="flex-1 min-h-0 overflow-y-auto -mt-20 pt-24 sm:-mt-24 sm:pt-28 px-4 pb-4 sm:px-6 sm:pb-6 md:px-8 md:pb-8 space-y-6">
        {loading && (
          <div className="flex items-center justify-center py-12">
            <div className="flex items-center space-x-3 text-primary">
              <Spinner size="sm" />
              <span className="font-medium">Cargando retornos...</span>
            </div>
          </div>
        )}

        {error && <ErrorCard message={error} onRetry={() => refetch()} />}

        {!loading && !error && (
          <div className="mx-auto max-w-7xl">
            <AnimatedList
              items={sortedReturns}
              keyExtractor={(retorno) => retorno.codigo.toString()}
              containerClassName="grid gap-4 w-full"
              emptyMessage="No hay retornos registrados actualmente."
              renderItem={(retorno, index) => (
                <RetornoCard
                  retorno={retorno}
                  index={index}
                  onRefresh={refetch}
                />
              )}
            />
          </div>
        )}
      </main>
    </div>
  );
}
