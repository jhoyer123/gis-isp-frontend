import type { AuthenticatedUser } from "./types";

export const REQUIRED_PASSWORD_CHANGE_ROUTE = "/cambiar-contrasena-obligatoria";
export const OWNER_CODE_SETUP_ROUTE = "/configurar-codigo-propietario";
export const REQUIRED_PASSWORD_CHANGE_NOTICE_KEY = "required-password-change-notice";

// La contraseña propia precede a la entrega del código del propietario.
export function getPendingSetupRoute(user: AuthenticatedUser) {
  if (user.requiereCambioContrasena) return REQUIRED_PASSWORD_CHANGE_ROUTE;
  if (user.esPropietario && !user.codigoRecuperacionActivo) {
    return OWNER_CODE_SETUP_ROUTE;
  }
  return null;
}
