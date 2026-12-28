export interface CodeGenerationCredentials {
  contrasena: string;
  segundoFactor?: string;
}

export interface RecoveryCodeResponse {
  codigo: string;
  tokenConfirmacion: string | null;
}

export interface VerifyRecoveryInput {
  nombreUsuario: string;
  codigo: string;
  segundoFactor?: string;
}

export interface RecoverySession {
  token: string;
  expiraEn: number;
}

export interface ResetRecoveryInput {
  token: string;
  nuevaContrasena: string;
  confirmarContrasena: string;
}

export interface ResetRecoveryResponse {
  codigo: string;
  tokenConfirmacion: string;
}

export const initialCodeKey = (userId: string) =>
  ["codigo-recuperacion-inicial", userId] as const;
