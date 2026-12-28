import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import {
  initialPasswordSchema,
  type InitialPasswordInput,
} from "../auth.schema";
import { changeInitialPassword } from "../auth.service";
import { REQUIRED_PASSWORD_CHANGE_NOTICE_KEY } from "../initialSetup";
import { useCurrentUser } from "./useCurrentUser";
import useLogout from "./useLogout";

export function useRequiredPasswordChange() {
  const { data: user } = useCurrentUser();
  const logoutMutation = useLogout();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { control, handleSubmit, reset } = useForm<InitialPasswordInput>({
    resolver: zodResolver(initialPasswordSchema),
    defaultValues: { nuevaContrasena: "", confirmarContrasena: "" },
  });

  const needsCode = user?.esPropietario && !user.codigoRecuperacionActivo;

  const successMessage = needsCode
    ? "Contraseña guardada. Inicia sesión para continuar con tu código de recuperación."
    : "Contraseña actualizada. Inicia sesión con tu nueva clave.";
    
  const changePasswordMutation = useMutation({
    mutationFn: changeInitialPassword,
    onSuccess: () => {
      reset();
      sessionStorage.setItem(
        REQUIRED_PASSWORD_CHANGE_NOTICE_KEY,
        successMessage,
      );
      queryClient.clear();
      navigate("/login", { replace: true });
    },
  });

  return {
    control,
    onSubmit: handleSubmit(({ nuevaContrasena }) => {
      changePasswordMutation.mutate(nuevaContrasena);
    }),
    onLogout: () => logoutMutation.mutate(),
    needsCode,
    isBusy: changePasswordMutation.isPending || logoutMutation.isPending,
    isSaving: changePasswordMutation.isPending,
    isLoggingOut: logoutMutation.isPending,
    submitError: changePasswordMutation.error,
  };
}
