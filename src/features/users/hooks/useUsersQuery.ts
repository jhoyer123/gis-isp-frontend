import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { getUsersService } from "../user.service";
import type { UserListParams } from "../types";

export const usersKeys = {
  lists: ["users", "list"] as const,
  list: (params: UserListParams) => [...usersKeys.lists, params] as const,
};

export function useUsersQuery(params: UserListParams) {
  return useQuery({
    queryKey: usersKeys.list(params),
    queryFn: ({ signal }) => getUsersService(params.status, params, signal),
    retry: 1,
    staleTime: Infinity,
    gcTime: 1000 * 60 * 30,
    refetchOnWindowFocus: false,
    placeholderData: keepPreviousData,
  });
}
