import { useQuery } from "@tanstack/react-query";

import { getPermissionsService } from "../role.service";
import { rolesKeys } from "./useRolesQuery";

// Hook para obtener la lista de permisos disponibles
export function usePermissionsQuery() {
  return useQuery({
    queryKey: rolesKeys.permissions,
    queryFn: ({ signal }) => getPermissionsService(signal),
    staleTime: Infinity,
    gcTime: 1000 * 60 * 30,
    retry: 1,
    refetchOnWindowFocus: false,
  });
}
