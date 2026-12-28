import { axiosClient } from "@/api/axiosClient";
import type { PasswordResetConfirmationInput } from "./auth.schema";

export const confirmPasswordReset = async (
  token: string,
  data: PasswordResetConfirmationInput,
): Promise<void> => {
  await axiosClient.post("/auth/password-reset/confirm", {
    token,
    newPassword: data.nuevaContrasena,
  });
};
