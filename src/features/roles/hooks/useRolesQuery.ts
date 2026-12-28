import { keepPreviousData, skipToken, useQuery } from "@tanstack/react-query";

import type { TableQueryParams } from "@/components/common/data-table/types";
import { getRoleDetailService, getRolesService } from "../role.service";

type RolesKeys = {
  all: readonly ["roles"];
  list: (
    params: TableQueryParams,
  ) => readonly ["roles", "list", TableQueryParams];
  detail: (id: number) => readonly ["roles", "detail", number];
  permissions: readonly ["roles", "permissions"];
};

export const rolesKeys: RolesKeys = {
  all: ["roles"] as const,
  list: (params: TableQueryParams) => ["roles", "list", params],
  detail: (id: number) => ["roles", "detail", id],
  permissions: ["roles", "permissions"],
};

export function useRoleDetailQuery(id: number | undefined) {
  return useQuery({
    queryKey: rolesKeys.detail(id ?? 0),
    queryFn:
      id !== undefined
        ? ({ signal }) => getRoleDetailService(id, signal)
        : skipToken,
    staleTime: Infinity,
    gcTime: 1000 * 60 * 30,
    retry: 1,
    refetchOnMount: "always",
    refetchOnWindowFocus: false,
  });
}

// Hook para obtener la lista de roles con paginación, orden y búsqueda
export function useRolesQuery(params: TableQueryParams) {
  return useQuery({
    queryKey: rolesKeys.list(params),
    queryFn: ({ signal }) => getRolesService(params, signal),
    retry: 1,
    staleTime: Infinity,
    gcTime: 1000 * 60 * 30,
    refetchOnWindowFocus: false,
    placeholderData: keepPreviousData,
  });
}
