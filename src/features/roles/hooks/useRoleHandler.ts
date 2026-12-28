import { useToastPromise } from "@/hooks/useToastPromise";
import type { RoleOutput } from "../role.schema";
import { useRoleMutations } from "./useRoleMutations";

export function useRoleHandler() {
  const { create, update, addPermissions, remove } = useRoleMutations();
  const { execute } = useToastPromise();

  //hook para crear un nuevo rol
  const createRole = (values: RoleOutput) =>
    execute(create.mutateAsync(values), {
      loading: "Creando rol...",
      success: "Rol creado correctamente",
    });

  // Hook para actualizar un rol existente
  const updateRole = (
    id: number,
    values: Pick<RoleOutput, "nombre" | "descripcion">,
  ) =>
    execute(update.mutateAsync({ id, values }), {
      loading: "Actualizando rol...",
      success: "Rol actualizado correctamente",
    });

  // Hook para eliminar un rol existente
  const deleteRole = (id: number) =>
    execute(remove.mutateAsync(id), {
      loading: "Eliminando rol...",
      success: "Rol eliminado correctamente",
    });

  // Hook para guardar la selección completa de permisos de un rol existente
  const savePermissions = (id: number, permisos: string[]) =>
    execute(addPermissions.mutateAsync({ id, permisos }), {
      loading: "Guardando permisos...",
      success: "Permisos guardados correctamente",
    });

  return {
    createRole,
    updateRole,
    savePermissions,
    deleteRole,
    isLoading:
      create.isPending ||
      update.isPending ||
      addPermissions.isPending ||
      remove.isPending,
  };
}
