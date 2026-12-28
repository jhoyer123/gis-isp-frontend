import { useMutation } from "@tanstack/react-query";
import { confirmPasswordReset } from "../confirmPasswordReset.service";
import type { PasswordResetConfirmationInput } from "../auth.schema";

type PasswordResetConfirmationVariables =
  PasswordResetConfirmationInput & {
  token: string;
};

export function useConfirmPasswordReset() {
  return useMutation({
    mutationFn: ({ token, ...data }: PasswordResetConfirmationVariables) =>
      confirmPasswordReset(token, data),
  });
}
