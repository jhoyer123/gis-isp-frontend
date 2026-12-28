import { useMutation } from "@tanstack/react-query";
import { login } from "@/features/auth/auth.service";
import { useNavigate } from "react-router-dom";
import type { LoginResponse } from "../types";
import { useCompleteLogin } from "./useCompleteLogin";

const useLogin = () => {
  const navigate = useNavigate();
  const completeLogin = useCompleteLogin();

  return useMutation({
    mutationFn: login,

    onSuccess: async (data: LoginResponse) => {
      if (data.requiereDosFactores) {
        navigate("/login/2fa");
        return;
      }

      await completeLogin(data);
    },

    gcTime: 0,
  });
};

export default useLogin;
