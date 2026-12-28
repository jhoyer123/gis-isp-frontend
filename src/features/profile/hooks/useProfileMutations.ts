import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  updateAccountProfileService,
  updatePersonalProfileService,
  changePasswordService,
  setupTwoFactorService,
  disableTwoFactorService,
  enableTwoFactorService,
  type UpdateAccountPayload,
} from "@/features/profile/profile.service";
import type { PersonalInfoInput } from "../profile.schema";
import { usersKeys } from "@/features/users/hooks/useUsersQuery";
import type { AuthenticatedUser } from "@/features/auth/types";
import type { ProfileUser } from "../types";

// hook para actualizar la información personal del usuario
export const useUpdatePersonalProfile = () => {
  const queryClient = useQueryClient();

  //hook para actualizar la información personal del usuario (teléfono)
  return useMutation({
    mutationFn: ({ profileData }: { profileData: PersonalInfoInput }) =>
      updatePersonalProfileService(profileData),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["profile"] }),
        queryClient.invalidateQueries({ queryKey: usersKeys.lists }),
      ]);
    },
  });
};

// hook para actualizar la información de la cuenta del usuario (avatar)
export const useUpdateAccountProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateAccountPayload) =>
      updateAccountProfileService(data),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["profile"] }),
        queryClient.invalidateQueries({ queryKey: ["usuario-actual"] }),
        queryClient.invalidateQueries({ queryKey: usersKeys.lists }),
      ]);
    },
  });
};

// hook para cambiar contraseña
export const useChangePassword = () => {
  return useMutation({
    mutationFn: ({
      nuevaContrasena,
      contrasenaActual,
    }: {
      nuevaContrasena: string;
      contrasenaActual: string;
    }) => changePasswordService(nuevaContrasena, contrasenaActual),
  });
};

// 2FA hooks
// hook para configurar 2FA paso 1
export const useSetupTwoFactor = () => {
  return useMutation({
    mutationFn: () => setupTwoFactorService(),
  });
};

// hook para habilitar 2FA
export const useEnableTwoFactor = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (codigo: string) => enableTwoFactorService(codigo),
    onMutate: () =>
      queryClient.getQueryData<AuthenticatedUser>(["usuario-actual"])?.id,
    onSuccess: async (_data, _codigo, userId) => {
      // Actualizar el estado confirmado sin desmontar la pantalla que entrega los códigos.
      const user = queryClient.getQueryData<AuthenticatedUser>([
        "usuario-actual",
      ]);
      if (user && user.id === userId) {
        await Promise.all([
          queryClient.cancelQueries({
            queryKey: ["usuario-actual"],
            exact: true,
          }),
          queryClient.cancelQueries({
            queryKey: ["profile", user.id],
            exact: true,
          }),
        ]);
        queryClient.setQueryData<AuthenticatedUser>(
          ["usuario-actual"],
          (current) =>
            current && current.id === userId
              ? { ...current, dosFactoresHabilitado: true }
              : current,
        );
        queryClient.setQueryData<ProfileUser>(
          ["profile", user.id],
          (profile) =>
            profile ? { ...profile, dosFactoresHabilitado: true } : undefined,
        );
      }
      void queryClient.invalidateQueries({ queryKey: usersKeys.lists });
    },
  });
};

// hook para deshabilitar 2FA
export const useDisableTwoFactor = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      contrasena,
      codigo,
    }: {
      contrasena: string;
      codigo: string;
    }) => disableTwoFactorService(contrasena, codigo),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["profile"] }),
        queryClient.invalidateQueries({ queryKey: ["usuario-actual"] }),
        queryClient.invalidateQueries({ queryKey: usersKeys.lists }),
      ]);
    },
  });
};
