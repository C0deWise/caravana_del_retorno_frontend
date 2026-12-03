import { useState, useCallback, useEffect } from "react";
import { PublicationData } from "@/types/publication.types";
import { getPublicationsByRetornoService } from "../createPublication/services/publication.service";
import { useAuth } from "@/auth/context/AuthContext";
import { getMockPublications } from "@/mocks/publication.mock";
import { useDev } from "@/features/dev/context/DevContext";

export function usePublications(externalRetornoId?: number, useMocks?: boolean) {
  const { user } = useAuth();
  const { featureFlags } = useDev();
  const effectiveUseMocks = useMocks ?? featureFlags.USE_PUBLICATION_MOCKS;

  const [publications, setPublications] = useState<PublicationData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const authRetornoId = user?.codigo_retorno ?? 0;
  const retornoId = externalRetornoId ?? authRetornoId;

  const fetchPublications = useCallback(async () => {
    setLoading(true);
    setError(null);

    if (effectiveUseMocks) {
      const mockData = getMockPublications();
      setPublications(
        retornoId ? mockData.filter((pub) => pub.retorno === retornoId) : mockData
      );
      setLoading(false);
      return;
    }

    if (!retornoId) {
      setPublications([]);
      setLoading(false);
      return;
    }

    try {
      const data = await getPublicationsByRetornoService(retornoId);
      setPublications(data);
    } catch {
      setError("Error al cargar las publicaciones");
      setPublications([]);
    } finally {
      setLoading(false);
    }
  }, [retornoId, effectiveUseMocks]);

  useEffect(() => {
    fetchPublications();
  }, [fetchPublications]);

  return {
    publications,
    loading,
    error,
    refetch: fetchPublications,
  };
}
