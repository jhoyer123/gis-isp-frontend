import { axiosClient } from "@/api/axiosClient";
import { parseApiResponse } from "@/lib/apiResponse";
import {
  recoveryCodeResponseSchema,
  recoverySessionSchema,
  resetRecoveryResponseSchema,
} from "./recovery.schema";
import type {
  CodeGenerationCredentials,
  RecoveryCodeResponse,
  RecoverySession,
  ResetRecoveryInput,
  ResetRecoveryResponse,
  VerifyRecoveryInput,
} from "./types";

//Service - Genera un nuevo código de recuperación con las credenciales del propietario
export async function generateRecoveryCode(
  credentials: CodeGenerationCredentials,
): Promise<RecoveryCodeResponse> {
  const { data } = await axiosClient.post<RecoveryCodeResponse>(
    "/recovery/code",
    credentials,
  );
  return parseApiResponse(recoveryCodeResponseSchema, data);
}

// Service - Confirma que el propietario guardó su código de recuperación desde una sesión autenticada
export async function confirmRecoveryCode(code: string): Promise<void> {
  await axiosClient.post("/recovery/confirm", { codigo: code, guardado: true });
}

// Service - Verifica el código de recuperación y el segundo factor, si corresponde, para obtener una sesión temporal
export async function verifyRecovery(
  input: VerifyRecoveryInput,
): Promise<RecoverySession> {
  const { data } = await axiosClient.post<RecoverySession>(
    "/recovery/verify",
    input,
  );
  return parseApiResponse(recoverySessionSchema, data);
}

// Service - Cambia la contraseña con el token temporal y obtiene un nuevo código de recuperación
export async function resetRecoveryPassword(
  input: ResetRecoveryInput,
): Promise<ResetRecoveryResponse> {
  const { data } = await axiosClient.post<ResetRecoveryResponse>(
    "/recovery/reset",
    input,
  );
  return parseApiResponse(
    resetRecoveryResponseSchema,
    data,
    "No se recibió el código de recuperación completo. La contraseña podría haberse actualizado. Verifica tu acceso antes de repetir la operación.",
  );
}

// Service - Confirma con el token de confirmación que se guardó el nuevo código tras recuperar la cuenta
export async function confirmRecoveredCode(
  token: string,
  codigo: string,
): Promise<void> {
  await axiosClient.post("/recovery/confirm-print", {
    token,
    codigo,
    guardado: true,
  });
}
