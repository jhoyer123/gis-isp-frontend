import { useQuery } from "@tanstack/react-query";
import { getRolesForForm } from "@/features/roles/role.service";

//hook para obtener los roles para los forms
export function useRolesForFormQuery() {
  return useQuery({
    queryKey: ["rolesForForm"],
    queryFn: () => getRolesForForm(),
    retry: 1,
    staleTime: Infinity,
    gcTime: 1000 * 60 * 30, // 30 minutes
    refetchOnWindowFocus: false,
  });
}
