import { useCallback, useEffect, useState } from "react";
import { Retorno } from "../types/retorno.types";
import { retornoService } from "../services/retorno.service";
import { ApiError } from "@/services/api.services";
import { getMockReturns } from "@/mocks/return.mock";
import { useDev } from "@/features/dev/context/DevContext";

interface UseListReturnReturn {
    listReturns: () => Promise<Retorno[] | null>;
    refetch: () => Promise<Retorno[] | null>;
    returns: Retorno[];
    loading: boolean;
    error: string | null;
}

export const useListReturn = (autoFetch = false, useMocks?: boolean): UseListReturnReturn => {
    const { featureFlags } = useDev();
    const effectiveUseMocks = useMocks ?? featureFlags.USE_RETURN_MOCKS;

    const [returns, setReturns] = useState<Retorno[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const listReturns = useCallback(async (): Promise<Retorno[] | null> => {
        setLoading(true);
        setError(null);

        if (effectiveUseMocks) {
            const mockData = getMockReturns();
            setReturns(mockData);
            setLoading(false);
            return mockData;
        }

        try {
            const response = await retornoService.getReturns();
            setReturns(response);
            return response;
        } catch (err) {
            if (err instanceof ApiError) {
                setError(err.message);
            } else {
                setError("Error al cargar los retornos");
            }
            return null;
        } finally {
            setLoading(false);
        }
    }, [effectiveUseMocks]);

    useEffect(() => {
        if (autoFetch) {
            void listReturns();
        }
    }, [autoFetch, effectiveUseMocks, listReturns]);

    return {
        listReturns,
        refetch: listReturns,
        returns,
        loading,
        error
    };
};