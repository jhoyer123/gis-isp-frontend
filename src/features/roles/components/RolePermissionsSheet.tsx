import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useRoleDetailQuery } from "../hooks/useRolesQuery";
import { useRoleHandler } from "../hooks/useRoleHandler";
import type { Permission, RoleDetail, RoleListItem } from "../types";
import { PermissionGroups } from "./PermissionGroups";
import { QueryError, QueryLoading } from "@/components/common/QueryState";
import {
  hasValidPermissionDependencies,
  togglePermission,
} from "../permissionDependencies";

type RolePermissionsSheetProps = {
  role: RoleListItem;
  onClose: () => void;
  permissions: Permission[];
  currentRoleName: string;
};

export function RolePermissionsSheet({
  role,
  onClose,
  permissions,
  currentRoleName,
}: RolePermissionsSheetProps) {
  // obtener permisos asignados al rol
  const {
    data: detail,
    isPending,
    isError,
    isFetching,
    isPaused,
    error,
    refetch,
  } = useRoleDetailQuery(role.id);
  const isOwnRole = detail?.nombre === currentRoleName;
  const isReady =
    detail && !isError && !isPending && !isFetching && !isPaused && !isOwnRole;

  return (
    <Sheet
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <SheetContent
        className="w-full! max-w-full! sm:w-md! sm:max-w-md!"
        showCloseButton={false}
      >
        <SheetHeader className="space-y-2 pb-0">
          <SheetTitle className="text-lg font-medium font-heading">
            Configurar permisos
          </SheetTitle>

          <SheetDescription className="text-sm leading-relaxed font-sans">
            Configura los permisos que determinan qué acciones puede realizar el
            rol{" "}
            <span className="font-medium text-foreground wrap-break-word">
              {detail?.nombre ?? role.nombre}.
            </span>
          </SheetDescription>
        </SheetHeader>

        {isError ? (
          <QueryError
            message="No se pudieron cargar los permisos."
            error={error}
            isRetrying={isFetching}
            onRetry={() => void refetch()}
          />
        ) : isPending || isFetching || isPaused ? (
          <QueryLoading
            message={
              isPaused ? "Esperando conexión..." : "Cargando permisos..."
            }
          />
        ) : isOwnRole ? (
          <p role="alert" className="px-4 text-sm text-destructive">
            No puedes modificar los permisos de tu propio rol.
          </p>
        ) : isReady ? (
          <PermissionEditor
            key={detail.id}
            role={detail}
            permissions={permissions}
            onClose={onClose}
          />
        ) : null}
        {!isReady && (
          <SheetFooter className="border-t">
            <Button type="button" variant="outline" onClick={onClose}>
              Cerrar
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}

function PermissionEditor({
  role,
  permissions,
  onClose,
}: {
  role: RoleDetail;
  permissions: Permission[];
  onClose: () => void;
}) {
  const [selected, setSelected] = useState(role.permisos);
  const { savePermissions, isLoading } = useRoleHandler();
  const isValid = hasValidPermissionDependencies(selected);
  const toggle = (code: string, checked: boolean) =>
    setSelected((current) => togglePermission(current, code, checked));

  // Maneja la petición de guardar los permisos asignados al rol
  const save = async () => {
    if (isLoading || !isValid) return;

    try {
      await savePermissions(role.id, selected);
      onClose();
    } catch {
      // El mensaje de error se muestra mediante la notificación de la mutación.
    }
  };

  return (
    <>
      <div className="min-h-0 flex-1 overflow-y-auto px-4">
        <p className="mb-3 text-xs text-muted-foreground font-sans">
          {selected.length} de {permissions.length} seleccionados
        </p>
        <PermissionGroups
          permissions={permissions}
          selected={selected}
          disabled={isLoading}
          onToggle={toggle}
        />
      </div>
      <SheetFooter className="border-t">
        <Button
          type="button"
          className="cursor-pointer"
          onClick={save}
          disabled={isLoading || !isValid}
        >
          {isLoading ? "Guardando..." : "Guardar permisos"}
        </Button>
        <Button
          type="button"
          variant="outline"
          className="cursor-pointer"
          onClick={onClose}
          disabled={isLoading}
        >
          Cancelar
        </Button>
      </SheetFooter>
    </>
  );
}
