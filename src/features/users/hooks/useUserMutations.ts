import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { AuthenticatedUser } from "@/features/auth/types";
import {
  createUserService,
  deleteUserService,
  resetUserPasswordService,
  updateUserService,
} from "../user.service";
import type { CreateUserOutput, UpdateUserOutput } from "../user.schema";
import { usersKeys } from "./useUsersQuery";

export function useUserMutations() {
  const queryClient = useQueryClient();
  const [isCreating, setIsCreating] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const invalidateList = () =>
    queryClient.invalidateQueries({ queryKey: usersKeys.lists });

  // La respuesta con la contraseña temporal no pasa por la caché de mutaciones.
  const create = async (values: CreateUserOutput) => {
    setIsCreating(true);
    try {
      const result = await createUserService(values);
      void invalidateList();
      return result;
    } finally {
      setIsCreating(false);
    }
  };

  // Mutación para actualizar un usuario existente
  const update = useMutation({
    mutationFn: ({ id, values }: { id: string; values: UpdateUserOutput }) =>
      updateUserService(id, values),
    onSuccess: async (_data, { id }) => {
      const isCurrentUser =
        queryClient.getQueryData<AuthenticatedUser>(["usuario-actual"])?.id ===
        id;
      const invalidations = [invalidateList()];
      if (isCurrentUser) {
        invalidations.push(
          queryClient.invalidateQueries({ queryKey: ["usuario-actual"] }),
          queryClient.invalidateQueries({ queryKey: ["profile"] }),
        );
      }
      await Promise.all(invalidations);
    },
  });

  // Mutación para eliminar un usuario existente
  const remove = useMutation({
    mutationFn: deleteUserService,
    onSuccess: invalidateList,
  });

  // Conserva la contraseña temporal fuera de la caché de mutaciones.
  const reset = async (id: string) => {
    setIsResetting(true);
    try {
      return await resetUserPasswordService(id);
    } finally {
      setIsResetting(false);
    }
  };

  return { create, update, remove, reset, isCreating, isResetting };
}
