import { axiosClient } from "@/api/axiosClient";
import { pageResponseSchema } from "@/components/common/data-table/page-response.schema";
import { parseApiResponse } from "@/lib/apiResponse";
import type {
  PageResponse,
  TableQueryParams,
} from "@/components/common/data-table/types";
import type { CreateUserOutput, UpdateUserOutput } from "./user.schema";
import {
  createdUserResponseSchema,
  temporaryPasswordResponseSchema,
  userResponseSchema,
} from "./user.schema";
import type {
  CreatedUserResponse,
  TemporaryPasswordResponse,
  UserListItem,
} from "./types";

// Service para crear un nuevo usuario
export async function createUserService(
  values: CreateUserOutput,
): Promise<CreatedUserResponse> {
  const { data } = await axiosClient.post<CreatedUserResponse>("/users", {
    ...values,
    telefono: values.telefono || null,
    ci: values.ci || null,
  });
  return parseApiResponse(
    createdUserResponseSchema,
    data,
    "No se recibieron los datos de la cuenta creada. Consulta la lista de usuarios antes de repetir la operación.",
  );
}

// Service para actualizar un usuario existente
export async function updateUserService(
  id: string,
  values: UpdateUserOutput,
): Promise<void> {
  await axiosClient.put(`/users/${id}`, {
    ...values,
    telefono: values.telefono || null,
    ci: values.ci || null,
  });
}

// Service para eliminar un usuario existente
export async function deleteUserService(id: string): Promise<void> {
  await axiosClient.delete(`/users/${id}`);
}

// Service para obtener los usuarios con paginación y filtros
export async function getUsersService(
  status: string | undefined,
  params: TableQueryParams,
  signal?: AbortSignal,
): Promise<PageResponse<UserListItem>> {
  const { data } = await axiosClient.get<PageResponse<UserListItem>>("/users", {
    params: {
      page: params.page,
      size: params.size,
      sort: params.sort,
      search: params.search,
      status: status,
    },
    signal,
  });
  return parseApiResponse(pageResponseSchema(userResponseSchema), data);
}

// Service para restablecer la contraseña de un usuario existente
export async function resetUserPasswordService(
  id: string,
): Promise<TemporaryPasswordResponse> {
  const { data } = await axiosClient.post<TemporaryPasswordResponse>(
    `/passwords/users/${id}/reset`,
  );
  return parseApiResponse(
    temporaryPasswordResponseSchema,
    data,
    "No se recibió la contraseña temporal. Comprueba el resultado del restablecimiento antes de repetirlo.",
  );
}
