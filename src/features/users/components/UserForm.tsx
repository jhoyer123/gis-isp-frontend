import { isAxiosError } from "axios";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { DisplayField } from "@/components/common/DisplayField";
import { FormSelect } from "@/components/common/FormSelect";
import { FormTextField } from "@/components/common/FormTextField";
import { Button } from "@/components/ui/button";
import type { RoleForForm } from "@/features/roles/types";
import type { CrudDialogMode } from "@/hooks/useCrudDialog";
import { useUserHandler } from "../hooks/useUserHandler";
import {
  createUserSchema,
  updateUserSchema,
  userSchema,
  type UserInput,
  type UserOutput,
} from "../user.schema";
import type { CreatedUserResponse, UserListItem } from "../types";
import { useMemo } from "react";

const BASE_STATUS_OPTIONS = [
  { value: "ACTIVO", label: "Activo" },
  { value: "SUSPENDIDO", label: "Suspendido" },
];

const INACTIVE_STATUS_OPTION = { value: "INACTIVO", label: "Inactivo" };

const editableFields = [
  "nombres",
  "apellidos",
  "telefono",
  "ci",
  "rolId",
  "estado",
] as const;

type UserFormProps = {
  initialValues?: UserListItem;
  roles: RoleForForm[];
  mode: CrudDialogMode;
  onOpenChange: (open: boolean) => void;
  onCreated: (result: CreatedUserResponse) => void;
  currentUserId: string;
};

export function UserForm({
  initialValues,
  roles,
  mode,
  onOpenChange,
  onCreated,
  currentUserId,
}: UserFormProps) {
  const isView = mode === "view";
  const isSelf = initialValues?.id === currentUserId;

  const statusOptions = useMemo(() => {
    if (isView && initialValues?.estado === "INACTIVO") {
      return [...BASE_STATUS_OPTIONS, INACTIVE_STATUS_OPTION];
    }
    return BASE_STATUS_OPTIONS;
  }, [isView, initialValues?.estado]);

  // Definir el formulario
  const { control, handleSubmit, setError } = useForm<
    UserInput,
    unknown,
    UserOutput
  >({
    resolver: zodResolver(userSchema),
    defaultValues: {
      nombres: initialValues?.nombres ?? "",
      apellidos: initialValues?.apellidos ?? "",
      telefono: initialValues?.telefono ?? "",
      ci: initialValues?.ci ?? "",
      rolId: initialValues?.rolId ?? "",
      estado: initialValues?.estado,
    },
  });

  // Crear las opciones de roles para el select
  const roleOptions = roles.map((role) => ({
    value: String(role.id),
    label: role.nombre,
  }));

  // Si el usuario tiene un rol que no está en la lista de roles, agregarlo como opción
  if (
    initialValues &&
    !roleOptions.some((option) => option.value === String(initialValues.rolId))
  ) {
    roleOptions.push({
      value: String(initialValues.rolId),
      label: initialValues.nombreRol,
    });
  }

  // Manejo de la creación y actualización de usuarios
  const { createUser, updateUser, isLoading } = useUserHandler();

  const onSubmit = async (values: UserOutput) => {
    try {
      if (mode === "create") {
        const result = await createUser(createUserSchema.parse(values));
        onOpenChange(false);
        onCreated(result);
      } else if (mode === "update" && initialValues) {
        await updateUser(initialValues.id, updateUserSchema.parse(values));
        onOpenChange(false);
      }
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === 400) {
        const messages = error.response.data?.messages;
        if (messages && typeof messages === "object") {
          for (const field of editableFields) {
            const message = messages[field];
            if (typeof message === "string") setError(field, { message });
          }
        }
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {initialValues && (
        <DisplayField
          label="Nombre de usuario"
          value={initialValues.nombreUsuario}
        />
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <FormTextField
          control={control}
          name="nombres"
          label="Nombres"
          placeholder="Ej. Juan Carlos"
          required
          readOnly={isView}
          disabled={isLoading}
          maxLength={100}
          autoComplete="given-name"
        />
        <FormTextField
          control={control}
          name="apellidos"
          label="Apellidos"
          placeholder="Ej. Pérez Gómez"
          required
          readOnly={isView}
          disabled={isLoading}
          maxLength={100}
          autoComplete="family-name"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormTextField
          control={control}
          name="telefono"
          label="Teléfono"
          placeholder="Ej. 71234567"
          type="tel"
          readOnly={isView}
          disabled={isLoading}
          maxLength={8}
          autoComplete="tel"
          readOnlyEmptyText="Sin teléfono"
        />
        <FormTextField
          control={control}
          name="ci"
          label="Cédula"
          placeholder="Ej. 8456123 LP"
          readOnly={isView}
          disabled={isLoading}
          maxLength={20}
          readOnlyEmptyText="Sin cédula"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormSelect
          control={control}
          name="rolId"
          label="Rol"
          placeholder="Selecciona un rol"
          options={roleOptions}
          required
          disabled={isLoading}
          readOnly={isView || isSelf}
        />
        {mode !== "create" && (
          <FormSelect
            control={control}
            name="estado"
            label="Estado"
            options={statusOptions}
            disabled={isLoading}
            readOnly={isView || isSelf}
          />
        )}
      </div>
      {isView && initialValues && (
        <div className="grid gap-4 sm:grid-cols-2">
          <DisplayField
            label="Autenticación de dos factores (2FA)"
            value={
              initialValues.dosFactoresHabilitado
                ? "Habilitada"
                : "No habilitada"
            }
          />
        </div>
      )}
      <div className="flex flex-wrap justify-end gap-2 pt-2">
        <Button
          type="button"
          variant="outline"
          className="cursor-pointer"
          disabled={isLoading}
          onClick={() => onOpenChange(false)}
        >
          {isView ? "Cerrar" : "Cancelar"}
        </Button>
        {!isView && (
          <Button type="submit" disabled={isLoading} className="cursor-pointer">
            {isLoading
              ? "Guardando..."
              : mode === "create"
                ? "Crear usuario"
                : "Guardar cambios"}
          </Button>
        )}
      </div>
    </form>
  );
}
