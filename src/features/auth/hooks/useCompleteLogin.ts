import { isCancelledError, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import { getCurrentUser } from "../auth.service";
import { getPendingSetupRoute } from "../initialSetup";
import type { SuccessfulLoginResponse } from "../types";
import { initialCodeKey } from "@/features/recovery/types";

export function useCompleteLogin() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return async (response: SuccessfulLoginResponse) => {
    // Una nueva identidad no debe heredar datos ni permisos de la sesión anterior.
    await queryClient.cancelQueries();
    queryClient.removeQueries();
    const user = await queryClient.fetchQuery({
      queryKey: ["usuario-actual"],
      queryFn: getCurrentUser,
      staleTime: 0,
    }).catch((error: unknown) => {
      if (isCancelledError(error)) return undefined;
      if (isAxiosError(error) && error.response?.status === 401) throw error;
      // La sesión ya fue creada; la ruta protegida permite recuperar /auth/me.
      navigate("/dashboard", { replace: true });
      return undefined;
    });

    if (!user) return;

    if (user.esPropietario && !user.codigoRecuperacionActivo && response.codigoRecuperacion) {
      // Solo memoria: nunca history.state, localStorage ni sessionStorage.
      queryClient.setQueryData(initialCodeKey(user.id), response.codigoRecuperacion);
    }

    navigate(getPendingSetupRoute(user) ?? "/dashboard", { replace: true });
  };
}
