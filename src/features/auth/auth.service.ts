import { axiosClient } from "@/api/axiosClient";
import type {
  LoginResponse,
  SuccessfulLoginResponse,
  AuthenticatedUser,
} from "@/features/auth/types";
import type { LoginInput } from "./auth.schema";
import { authenticatedUserSchema, loginResponseSchema, successfulLoginResponseSchema } from "./auth.schema";
import { parseApiResponse } from "@/lib/apiResponse";

// Servicios para la autenticación de usuarios
export const login = async (
  credentials: LoginInput,
): Promise<LoginResponse> => {
  const { data } = await axiosClient.post<LoginResponse>(
    "/auth/login",
    credentials,
  );

  return parseApiResponse(loginResponseSchema, data);
};

// Servicio para verificar el código de dos factores
export const verifyTwoFactor = async (
  codigo: string,
): Promise<SuccessfulLoginResponse> => {
  const { data } = await axiosClient.post<SuccessfulLoginResponse>(
    "/auth/two-factor/verify",
    { codigo },
  );

  return parseApiResponse(successfulLoginResponseSchema, data);
};

// Servicio para cerrar la sesión del usuario
export const logout = async (): Promise<void> => {
  await axiosClient.post("/auth/logout");
};

// Servicio para cambiar la contraseña inicial del usuario
export const changeInitialPassword = async (
  nuevaContrasena: string,
): Promise<void> => {
  await axiosClient.patch("/passwords/change-initial", { nuevaContrasena });
};

// Servicio para obtener los datos del usuario autenticado al iniciar sesión
export const getCurrentUser = async (): Promise<AuthenticatedUser> => {
  const { data } = await axiosClient.get<AuthenticatedUser>("/auth/me");
  return parseApiResponse(authenticatedUserSchema, data);
};

// Servicio para refrescar la sesión del usuario
export const refreshSession = async (): Promise<SuccessfulLoginResponse> => {
  const { data } =
    await axiosClient.post<SuccessfulLoginResponse>("/auth/refresh");

  return data;
};
