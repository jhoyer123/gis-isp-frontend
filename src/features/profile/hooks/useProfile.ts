import { skipToken, useQuery } from "@tanstack/react-query";
import { getUserProfileService } from "@/features/profile/profile.service";
import { useCurrentUser } from "@/features/auth/hooks/useCurrentUser";

export const useProfile = () => {
  //current user
  const { data: currentUser } = useCurrentUser();
  const userId = currentUser?.id;

  return useQuery({
    queryKey: ["profile", userId],
    queryFn: userId ? () => getUserProfileService(userId) : skipToken,
    staleTime: Infinity,
    gcTime: 1000 * 60 * 30, // 30 minutes
  });
};
