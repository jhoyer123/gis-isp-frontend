import { useToastPromise } from "@/hooks/useToastPromise";
import type { PersonalInfoInput } from "@/features/profile/profile.schema";
import {
  useUpdateAccountProfile,
  useUpdatePersonalProfile,
  useChangePassword,
  useSetupTwoFactor,
  useDisableTwoFactor,
  useEnableTwoFactor,
} from "@/features/profile/hooks/useProfileMutations";

export const useProfileHandler = () => {
  const updatePersonProfileMutation = useUpdatePersonalProfile();
  const changePasswordMutation = useChangePassword();
  const updateAccountInfoMutation = useUpdateAccountProfile();
  const setupMutation = useSetupTwoFactor();
  const enableMutation = useEnableTwoFactor();
  const disableMutation = useDisableTwoFactor();

  const { execute } = useToastPromise();

  // actualizar datos personales del usuario
  const updatePersonProfile = async (profileData: PersonalInfoInput) => {
    return execute(
      updatePersonProfileMutation.mutateAsync({
        profileData,
      }),
      {
        loading: "Actualizando datos personales...",
        success: "Telefono actualizado correctamente",
      },
    );
  };

  // actualizar datos de la cuenta del usuario
  const updateAccountInfo = async (avatarFile: File | Blob) => {
    return execute(
      updateAccountInfoMutation.mutateAsync({
        avatarFile,
      }),
      {
        loading: "Actualizando datos de la cuenta...",
        success: "Avatar actualizado correctamente",
      },
    );
  };

  // cambiar contraseña del usuario
  const changePassword = async (
    contrasenaActual: string,
    nuevaContrasena: string,
  ) => {
    return execute(
      changePasswordMutation.mutateAsync({
        contrasenaActual,
        nuevaContrasena,
      }),
      {
        loading: "Cambiando contraseña...",
        success:
          "Contraseña actualizada correctamente, vuelve a iniciar sesión.",
      },
    );
  };

  // 2FA configuration inicial
  const start = async () => {
    return execute(setupMutation.mutateAsync(), {
      loading: "Generando configuración 2FA...",
      success: "Escanea el código QR para continuar",
    });
  };

  // confirmar habilitación de 2FA
  const confirm = async (codigo: string) => {
    return execute(enableMutation.mutateAsync(codigo), {
      loading: "Verificando código...",
      success: "Autenticación en dos pasos activada",
    });
  };

  // deshabilitar 2FA
  const disable = async (contrasena: string, codigo: string) => {
    return execute(disableMutation.mutateAsync({ contrasena, codigo }), {
      loading: "Desactivando 2FA...",
      success: "Autenticación en dos pasos desactivada",
    });
  };

  const isLoading =
    updatePersonProfileMutation.isPending ||
    changePasswordMutation.isPending ||
    updateAccountInfoMutation.isPending ||
    setupMutation.isPending ||
    enableMutation.isPending ||
    disableMutation.isPending;

  return {
    updatePersonProfile,
    changePassword,
    updateAccountInfo,
    start,
    confirm,
    disable,
    isLoading,
  };
};
