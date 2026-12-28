import { axiosClient } from "@/api/axiosClient";
import type { PasswordResetRequestInput } from "./auth.schema";

export const requestPasswordReset = async (
  data: PasswordResetRequestInput,
): Promise<void> => {
  await axiosClient.post("/auth/password-reset/request", data);
};
