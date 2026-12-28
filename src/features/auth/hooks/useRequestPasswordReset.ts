import { useMutation } from "@tanstack/react-query";
import { requestPasswordReset } from "../passwordReset.service";

export function useRequestPasswordReset() {
  return useMutation({
    mutationFn: requestPasswordReset,
  });
}
