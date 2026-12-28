export interface SuccessfulLoginResponse {
  requiereDosFactores?: false;
  tipoToken: string;
  expiraEn: number;
  codigoRecuperacion: string | null;
  requiereConfirmacion: boolean;
}

export interface TwoFactorRequiredResponse {
  requiereDosFactores: true;
}

export type LoginResponse =
  | SuccessfulLoginResponse
  | TwoFactorRequiredResponse;

export interface AuthenticatedUser {
  id: string;
  nombreUsuario: string;
  urlAvatar?: string | null;
  nombres: string;
  apellidos: string;
  rol: string;
  permisos: string[];
  dosFactoresHabilitado: boolean;
  esPropietario: boolean;
  requiereCambioContrasena: boolean;
  codigoRecuperacionActivo: boolean;
}
