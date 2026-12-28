import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  addRolePermissionsService,
  createRoleService,
  deleteRoleService,
  updateRoleService,
} from "../role.service";
import type { RoleOutput } from "../role.schema";
import { rolesKeys } from "./useRolesQuery";
import { usersKeys } from "@/features/users/hooks/useUsersQuery";

export function useRoleMutations() {
  const queryClient = useQueryClient();

  const invalidateRoles = () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: ["roles", "list"] }),
      queryClient.invalidateQueries({ queryKey: ["rolesForForm"] }),
    ]);

  // hook crear un rol
  const create = useMutation({
    mutationFn: (values: RoleOutput) => createRoleService(values),
    onSuccess: invalidateRoles,
  });

  // hook actualizar un rol
  const update = useMutation({
    mutationFn: ({
      id,
      values,
    }: {
      id: number;
      values: Pick<RoleOutput, "nombre" | "descripcion">;
    }) => updateRoleService(id, values),
    onSuccess: (_data, { id }) =>
      Promise.all([
        invalidateRoles(),
        queryClient.invalidateQueries({ queryKey: usersKeys.lists }),
        queryClient.invalidateQueries({
          queryKey: rolesKeys.detail(id),
          refetchType: "none",
        }),
      ]),
  });

  // Guarda la selección completa de permisos.
  const addPermissions = useMutation({
    mutationFn: ({ id, permisos }: { id: number; permisos: string[] }) =>
      addRolePermissionsService(id, permisos),
    onSuccess: async (data, { id }) => {
      await queryClient.cancelQueries({
        queryKey: rolesKeys.detail(id),
      });
      queryClient.setQueryData(rolesKeys.detail(id), data);
    },
  });

  // hook eliminar un rol
  const remove = useMutation({
    mutationFn: (id: number) => deleteRoleService(id),
    onSuccess: (_data, id) => {
      queryClient.removeQueries({
        queryKey: rolesKeys.detail(id),
      });
      return invalidateRoles();
    },
  });

  return { create, update, addPermissions, remove };
}
