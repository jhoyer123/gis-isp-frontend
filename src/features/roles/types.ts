export interface RoleForForm {
  id: number;
  nombre: string;
}

export interface Permission {
  nombre: string;
  codigo: string;
  descripcion: string;
}

export interface RoleListItem {
  id: number;
  nombre: string;
  descripcion?: string;
  fechaCreacion: string;
}

export interface RoleDetail extends RoleForForm {
  descripcion?: string;
  permisos: string[];
}
