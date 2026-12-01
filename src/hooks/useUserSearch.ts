import { useState, useCallback, useRef } from "react";
import { ApiError } from "@/services/api.services";
import { userService } from "@/services/user.service";
import { useDev } from "@/features/dev/context/DevContext";
import type { UserSearchResult, UserSearchMode } from "@/types/user.types";

export const MOCK_SEARCH_USERS: UserSearchResult[] = [
  { id: 101, nombre: "Carlos", apellido: "Mendoza", documento: "1002345678", codigo_rol: 2, correo: "carlos@mock.com" },
  { id: 102, nombre: "María", apellido: "Gómez", documento: "1003456789", codigo_rol: 1, correo: "maria@mock.com" },
  { id: 103, nombre: "Andrés", apellido: "López", documento: "1004567890", codigo_rol: 1, correo: "andres@mock.com" },
  { id: 104, nombre: "Lucía", apellido: "Fernández", documento: "1005678901", codigo_rol: 1, correo: "lucia@mock.com" },
  { id: 105, nombre: "Mateo", apellido: "Rojas", documento: "1006789012", codigo_rol: 1, correo: "mateo@mock.com" },
] as unknown as UserSearchResult[];

interface UseUserSearchReturn {
  search: (mode: UserSearchMode, value: string, colonyId?: number | null) => Promise<UserSearchResult[] | null>;
  results: UserSearchResult[];
  loading: boolean;
  error: string | null;
}

const getErrorMessage = (err: unknown): string => {
  if (!(err instanceof ApiError)) {
    return "Error de conexión, intenta de nuevo";
  }

  switch (err.status) {
    case 404:
      return "No se encontraron resultados";
    case 422:
      return "Error de validación en la búsqueda";
    default:
      return err.message;
  }
};

export const useUserSearch = (): UseUserSearchReturn => {
  const { isDev, apiMode } = useDev();
  const [results, setResults] = useState<UserSearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const lastRequestRef = useRef<number>(0);

  const search = useCallback(
    async (mode: UserSearchMode, value: string, colonyId?: number | null): Promise<UserSearchResult[] | null> => {
      const trimmedValue = value.trim();

      if (!trimmedValue) {
        setError("Debes ingresar un valor para buscar");
        setResults([]);
        return null;
      }

      const currentRequestId = ++lastRequestRef.current;
      setLoading(true);
      setError(null);

      try {
        if (isDev && !apiMode) {
          await new Promise((resolve) => setTimeout(resolve, 250));
          const q = trimmedValue.toLowerCase();
          const mockFiltered = MOCK_SEARCH_USERS.filter((u) => {
            if (mode === "documento") return u.documento.toLowerCase().includes(q);
            if (mode === "nombre") return `${u.nombre} ${u.apellido}`.toLowerCase().includes(q);
            return `${u.nombre} ${u.apellido} ${u.documento}`.toLowerCase().includes(q);
          });
          if (currentRequestId !== lastRequestRef.current) return null;
          setResults(mockFiltered);
          return mockFiltered;
        }

        const response = await userService.createSearchFn(mode, value, colonyId);
        
        if (currentRequestId !== lastRequestRef.current) {
          return null;
        }

        setResults(response);
        return response;
      } catch (err) {
        if (currentRequestId === lastRequestRef.current) {
          setError(getErrorMessage(err));
          setResults([]);
        }
        return null;
      } finally {
        if (currentRequestId === lastRequestRef.current) {
          setLoading(false);
        }
      }
    },
    [],
  );

  return {
    search,
    results,
    loading,
    error,
  };
};
