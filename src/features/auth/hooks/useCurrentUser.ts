import { useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "@/features/auth/auth.service";

export function useCurrentUser() {
  return useQuery({
    queryKey: ["usuario-actual"],
    queryFn: getCurrentUser,
    staleTime: Infinity,
    gcTime: 1000 * 60 * 30, // 30 minutes
    retry: false,
  });
}
