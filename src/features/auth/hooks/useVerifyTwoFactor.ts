import { useMutation } from "@tanstack/react-query";
import { verifyTwoFactor } from "../auth.service";
import { useCompleteLogin } from "./useCompleteLogin";

const useVerifyTwoFactor = () => {
  const completeLogin = useCompleteLogin();

  return useMutation({
    mutationFn: verifyTwoFactor,

    onSuccess: completeLogin,
    gcTime: 0,
  });
};

export default useVerifyTwoFactor;
