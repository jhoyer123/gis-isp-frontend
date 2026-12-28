import { isAxiosError } from "axios";

import { useToastPromise } from "@/hooks/useToastPromise";
import type { CreateUserOutput, UpdateUserOutput } from "../user.schema";
import { useUserMutations } from "./useUserMutations";

export function useUserHandler() {
  const { create, update, remove, reset, isCreating, isResetting } =
    useUserMutations();
  const { execute } = useToastPromise();

  // Opciones para el manejo de errores en los formularios
  const formToastOptions = {
    suppressError: (error: unknown) =>
      isAxiosError(error) &&
      error.response?.status === 400 &&
      !!error.response.data?.messages,
  };

  // Hook para crear un usuario
  const createUser = (values: CreateUserOutput) =>
    execute(
      create(values),
      {
        loading: "Creando usuario...",
        success: "Usuario creado correctamente",
      },
      formToastOptions,
    );

  // Hook para actualizar un usuario existente
  const updateUser = (id: string, values: UpdateUserOutput) =>
    execute(
      update.mutateAsync({ id, values }),
      {
        loading: "Actualizando usuario...",
        success: "Usuario actualizado correctamente",
      },
      formToastOptions,
    );

  // Hook para eliminar un usuario existente
  const deleteUser = (id: string) =>
    execute(remove.mutateAsync(id), {
      loading: "Eliminando usuario...",
      success: "Usuario eliminado correctamente",
    });

  // Hook para restablecer la contraseña de un usuario existente
  const resetPassword = (id: string) =>
    execute(reset(id), {
      loading: "Generando contraseña temporal...",
      success: "Contraseña temporal generada",
    });

  return {
    createUser,
    updateUser,
    deleteUser,
    resetPassword,
    isLoading:
      isCreating || isResetting || update.isPending || remove.isPending,
    isResetting,
  };
}
