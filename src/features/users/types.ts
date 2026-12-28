import type { TableQueryParams } from "@/components/common/data-table/types";

// type para el estado de un usuario
export type UserStatus = "ACTIVO" | "INACTIVO" | "SUSPENDIDO";

// type para un usuario en la lista de usuarios
export interface UserListItem {
  id: string;
  nombres: string;
  apellidos: string;
  nombreUsuario: string;
  telefono: string | null;
  ci: string | null;
  rolId: number;
  nombreRol: string;
  estado: UserStatus;
  urlAvatar: string | null;
  dosFactoresHabilitado: boolean;
  esPropietario: boolean;
}

// type para la respuesta de la generación de contraseña temporal
export interface TemporaryPasswordResponse {
  id: string;
  nombreUsuario: string;
  contrasenaTemporal: string;
}

// type para la respuesta de la creación de un nuevo usuario
export interface CreatedUserResponse extends TemporaryPasswordResponse {
  nombres: string;
  apellidos: string;
  telefono: string | null;
  ci: string | null;
}

// type para enviar parametros de paginación y filtros a la API
// Específico de usuarios: hereda todo lo anterior y añade su filtro
export interface UserListParams extends TableQueryParams {
  status?: UserStatus;
}
