import { axiosClient } from "@/api/axiosClient";
import { z } from "zod";
import { parseApiResponse } from "@/lib/apiResponse";
import { pageResponseSchema } from "@/components/common/data-table/page-response.schema";
import {
  permissionResponseSchema,
  roleDetailResponseSchema,
  roleListItemResponseSchema,
  roleOptionResponseSchema,
} from "./role.schema";
import type {
  PageResponse,
  TableQueryParams,
} from "@/components/common/data-table/types";
import type {
  RoleDetail,
  RoleListItem,
  Permission,
  RoleForForm,
} from "./types";

// Service para crear un nuevo rol
export async function createRoleService(
  data: { nombre: string; descripcion?: string; permisos: string[] },
  signal?: AbortSignal,
) {
  const response = await axiosClient.post<RoleDetail>("/roles", data, {
    signal,
  });
  return response.data;
}

// Service para actualizar un rol existente
export async function updateRoleService(
  id: number,
  data: { nombre: string; descripcion?: string },
  signal?: AbortSignal,
) {
  const response = await axiosClient.put<RoleDetail>(`/roles/${id}`, data, {
    signal,
  });
  return response.data;
}

// Service para eliminar un rol existente
export async function deleteRoleService(id: number, signal?: AbortSignal) {
  await axiosClient.delete(`/roles/${id}`, { signal });
}

// Service para obtener roles con paginación y búsqueda
export async function getRolesService(
  params: TableQueryParams,
  signal?: AbortSignal,
): Promise<PageResponse<RoleListItem>> {
  const { data } = await axiosClient.get<PageResponse<RoleListItem>>("/roles", {
    params: {
      page: params.page,
      size: params.size,
      sort: params.sort,
      search: params.search,
    },
    signal,
  });
  return parseApiResponse(pageResponseSchema(roleListItemResponseSchema), data);
}

// Service para obtener todos los roles disponibles para el formulario de creación/edición de usuarios
export async function getRolesForForm(): Promise<RoleForForm[]> {
  const { data } = await axiosClient.get<RoleForForm[]>("/roles/all");
  return parseApiResponse(z.array(roleOptionResponseSchema), data);
}

// Obtiene el detalle actualizado del rol y sus permisos asignados.
export async function getRoleDetailService(
  id: number,
  signal?: AbortSignal,
): Promise<RoleDetail> {
  const { data } = await axiosClient.get<RoleDetail>(`/roles/${id}`, {
    signal,
  });
  return parseApiResponse(
    roleDetailResponseSchema.refine((role) => role.id === id),
    data,
  );
}

// Service para obtener permisos disponibles
export async function getPermissionsService(
  signal?: AbortSignal,
): Promise<Permission[]> {
  const { data } = await axiosClient.get<Permission[]>("/roles/permissions", {
    signal,
  });
  return parseApiResponse(z.array(permissionResponseSchema), data);
}

// Guarda la selección completa de permisos de un rol existente.
export async function addRolePermissionsService(
  id: number,
  permisos: string[],
  signal?: AbortSignal,
) {
  const response = await axiosClient.post<RoleDetail>(
    `/roles/${id}/permissions`,
    { permisos },
    { signal },
  );
  return parseApiResponse(roleDetailResponseSchema, response.data);
}
