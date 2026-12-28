import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { FormTextField } from "@/components/common/FormTextField";
import { FormTextarea } from "@/components/common/FormTextarea";
import { useRoleHandler } from "../hooks/useRoleHandler";
import { roleSchema, type RoleInput, type RoleOutput } from "../role.schema";
import type { Permission, RoleDetail } from "../types";
import { PermissionGroups } from "./PermissionGroups";
import { togglePermission } from "../permissionDependencies";

type RoleFormProps = {
  permissions: Permission[];
  onOpenChange: (open: boolean) => void;
} & (
  | { mode: "create"; initialValues?: never }
  | { mode: "view" | "update"; initialValues: RoleDetail }
);

export function RoleForm({
  initialValues,
  permissions,
  mode,
  onOpenChange,
}: RoleFormProps) {
  const isView = mode === "view";
  const [sheetOpen, setSheetOpen] = useState(false);
  const assignedCodes = initialValues?.permisos ?? [];
  const visiblePermissions = isView
    ? assignedCodes.map(
        (code) =>
          permissions.find((permission) => permission.codigo === code) ?? {
            codigo: code,
            nombre: code,
            descripcion: "",
          },
      )
    : permissions;

  // Formulario para crear o actualizar un rol
  const { control, handleSubmit, getValues, setValue } = useForm<
    RoleInput,
    unknown,
    RoleOutput
  >({
    resolver: zodResolver(roleSchema),
    defaultValues: {
      nombre: initialValues?.nombre ?? "",
      descripcion: initialValues?.descripcion ?? "",
      permisos: [],
    },
  });

  // Observa los cambios en el campo de permisos
  const selected = useWatch({ control, name: "permisos" }) ?? [];

  // Maneja la selección de permisos y la presentación del formulario
  const toggle = (code: string, checked: boolean) => {
    setValue(
      "permisos",
      togglePermission(getValues("permisos"), code, checked),
      { shouldDirty: true, shouldValidate: true },
    );
  };

  // Maneja la petición de creación o actualización del rol al enviar el formulario
  const { createRole, updateRole, isLoading } = useRoleHandler();
  const onSubmit = async (values: RoleOutput) => {
    if (isView || isLoading) return;

    try {
      if (mode === "create") await createRole(values);
      else if (mode === "update") {
        await updateRole(initialValues.id, {
          nombre: values.nombre,
          descripcion: values.descripcion,
        });
      }
      onOpenChange(false);
    } catch {
      // La notificación de la mutación muestra el error y conserva el formulario.
    }
  };

  return (
    <form
      id="role-form"
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
      noValidate
    >
      <FormTextField
        control={control}
        name="nombre"
        label="Nombre"
        placeholder="Ej. Administrador"
        required
        readOnly={isView}
        disabled={isLoading}
        autoFocus
        maxLength={50}
      />
      <FormTextarea
        control={control}
        name="descripcion"
        label="Descripción"
        placeholder="Describe el alcance del rol"
        readOnly={isView}
        disabled={isLoading}
        maxLength={250}
        rows={3}
        readOnlyEmptyText="Sin descripción"
      />
      {(mode === "create" || isView) && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button
            type="button"
            variant="default"
            className="h-auto min-h-8 max-w-full cursor-pointer whitespace-normal"
            onClick={() => setSheetOpen(true)}
            disabled={isLoading}
          >
            {isView
              ? `Ver permisos asignados (${assignedCodes.length})`
              : "Seleccionar permisos"}
          </Button>
          {!isView && (
            <p className="text-sm text-muted-foreground font-sans">
              {selected.length} permisos seleccionados
            </p>
          )}
          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetContent
              className="w-full! max-w-full! sm:w-md! sm:max-w-md!"
              showCloseButton={false}
            >
              <SheetHeader>
                <SheetTitle className="font-medium font-heading">
                  {isView ? "Permisos asignados" : "Permisos del nuevo rol"}
                </SheetTitle>
                <SheetDescription className="text-sm font-sans">
                  {isView
                    ? "Consulta los permisos actuales del rol."
                    : "Selecciona los permisos que se asignarán al crear el rol."}
                </SheetDescription>
              </SheetHeader>
              <div className="min-h-0 flex-1 overflow-y-auto px-4">
                {!isView && (
                  <p className="mb-3 text-xs text-muted-foreground font-sans">
                    {selected.length} de {permissions.length} seleccionados
                  </p>
                )}
                {isView && assignedCodes.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    Este rol no tiene permisos asignados.
                  </p>
                ) : (
                  <PermissionGroups
                    permissions={visiblePermissions}
                    selected={isView ? assignedCodes : selected}
                    disabled={isLoading}
                    onToggle={isView ? undefined : toggle}
                  />
                )}
              </div>
              <SheetFooter className="border-t">
                <Button
                  type="button"
                  className="cursor-pointer"
                  onClick={() => setSheetOpen(false)}
                >
                  {isView ? "Cerrar" : "Listo"}
                </Button>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      )}
      <div className="flex flex-wrap justify-end gap-2 pt-2">
        <Button
          type="button"
          variant="outline"
          className="cursor-pointer"
          onClick={() => onOpenChange(false)}
        >
          {isView ? "Cerrar" : "Cancelar"}
        </Button>
        {!isView && (
          <Button type="submit" className="cursor-pointer" disabled={isLoading}>
            {mode === "create" ? "Crear" : "Guardar cambios"}
          </Button>
        )}
      </div>
    </form>
  );
}
