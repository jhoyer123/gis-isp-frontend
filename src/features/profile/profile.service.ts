import { axiosClient } from "@/api/axiosClient";
import type { BackupCodesResponse, ProfileUser, SetupResponse } from "./types";
import type { PersonalInfoInput } from "./profile.schema";
import {
  backupCodesResponseSchema,
  twoFactorSetupResponseSchema,
} from "./profile.schema";
import { userResponseSchema } from "@/features/users/user.schema";
import { parseApiResponse } from "@/lib/apiResponse";

// Service para obtener el perfil del usuario
export const getUserProfileService = async (
  userId: string,
): Promise<ProfileUser> => {
  const { data } = await axiosClient.get(`/users/${userId}`);
  return parseApiResponse(userResponseSchema, data);
};

// Service para actualizar datos personales del usuario
export const updatePersonalProfileService = async (
  profileData: PersonalInfoInput,
): Promise<void> => {
  const { data } = await axiosClient.patch(
    `/users/me/profile/person`,
    profileData,
  );
  return data;
};

// Service para actualizar datos de la cuenta del usuario
export interface UpdateAccountPayload {
  avatarFile: File | Blob;
}

export const updateAccountProfileService = async ({
  avatarFile,
}: UpdateAccountPayload) => {
  const formData = new FormData();

  if (avatarFile) {
    formData.append("avatar", avatarFile);
  }

  const { data } = await axiosClient.patch(
    `/users/me/profile/account`,
    formData,
  );

  return data;
};

// Service para actualizar contraseña del usuario
export const changePasswordService = async (
  newPassword: string,
  currentPassword: string,
): Promise<void> => {
  const { data } = await axiosClient.patch("/passwords/change", {
    nuevaContrasena: newPassword,
    contrasenaActual: currentPassword,
  });
  return data;
};

// 2FA services
// Service para configurar la autenticación en dos pasos
export const setupTwoFactorService = async (): Promise<SetupResponse> => {
  const { data } = await axiosClient.post("/two-factor/setup");
  return parseApiResponse(twoFactorSetupResponseSchema, data);
};
// Service para habilitar la autenticación en dos pasos
export const enableTwoFactorService = async (
  codigo: string,
): Promise<BackupCodesResponse> => {
  const { data } = await axiosClient.post("/two-factor/enable", {
    codigo,
  });
  return parseApiResponse(
    backupCodesResponseSchema,
    data,
    "No se recibieron los códigos de respaldo. Comprueba el estado de la autenticación en dos pasos antes de repetir la activación.",
  );
};
// Service para deshabilitar la autenticación en dos pasos
export const disableTwoFactorService = async (
  contrasena: string,
  codigo: string,
): Promise<void> => {
  const { data } = await axiosClient.post("/two-factor/disable", {
    contrasena,
    codigo,
  });
  return data;
};
