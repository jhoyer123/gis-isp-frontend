import type { CrudDialogMode } from "@/hooks/useCrudDialog";
import { CrudDialog } from "@/components/common/CrudDialog";
import { QueryError, QueryLoading } from "@/components/common/QueryState";
import { RoleForm } from "./RoleForm";
import { useRoleHandler } from "../hooks/useRoleHandler";
import { useRoleDetailQuery } from "../hooks/useRolesQuery";
import type { Permission, RoleDetail, RoleListItem } from "../types";

type RoleDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: CrudDialogMode;
  role?: RoleListItem;
  permissions: Permission[];
  currentRoleName: string;
};

export function RoleDialog({
  open,
  onOpenChange,
  mode,
  role,
  permissions,
  currentRoleName,
}: RoleDialogProps) {
  const { deleteRole, isLoading } = useRoleHandler();
  // Obtener el detalle del rol seleccionado si no estamos en modo de creación
  const detail = useRoleDetailQuery(
    open && mode !== "create" ? role?.id : undefined,
  );

  // Determinar si el detalle del rol está cargando o si es el propio rol del usuario actual
  const isDetailLoading =
    detail.isPending || detail.isFetching || detail.isPaused;
  const isOwnRole = detail.data?.nombre === currentRoleName;
  const readyDetail =
    !detail.isError && !isDetailLoading ? detail.data : undefined;

  // Títulos y descripciones para cada modo del diálogo
  const titles: Record<CrudDialogMode, string> = {
    create: "Crear rol",
    update: "Editar rol",
    view: "Detalles del rol",
    delete: "Eliminar rol",
  };
  const descriptions: Record<CrudDialogMode, string> = {
    create: "Ingresa los datos y permisos del nuevo rol.",
    update: "Modifica el nombre y la descripción del rol.",
    view: "Información del rol.",
    delete:
      "¿Estás seguro de que deseas eliminar este rol? Esta acción no se puede deshacer.",
  };

  // Maneja la eliminación de un rol seleccionado
  const handleDelete = async (selectedRole: RoleDetail) => {
    if (!readyDetail || isOwnRole || isLoading) return;

    try {
      await deleteRole(selectedRole.id);
      onOpenChange(false);
    } catch {
      // La notificación de la mutación muestra el error.
    }
  };

  return (
    <CrudDialog
      open={open}
      mode={mode}
      item={isOwnRole ? undefined : readyDetail}
      onOpenChange={onOpenChange}
      title={titles[mode]}
      description={descriptions[mode]}
      deleteDescription={descriptions.delete}
      isLoading={isLoading}
      onDelete={handleDelete}
    >
      {mode === "create" ? (
        <RoleForm
          mode="create"
          permissions={permissions}
          onOpenChange={onOpenChange}
        />
      ) : !role ? (
        <p role="alert" className="text-sm text-destructive">
          No se ha seleccionado un rol.
        </p>
      ) : detail.isError ? (
        <QueryError
          message="No se pudo cargar el detalle del rol."
          error={detail.error}
          isRetrying={detail.isFetching}
          onRetry={() => void detail.refetch()}
        />
      ) : isDetailLoading ? (
        <QueryLoading
          message={
            detail.isPaused ? "Esperando conexión..." : "Cargando rol..."
          }
        />
      ) : readyDetail && isOwnRole && mode !== "view" ? (
        <p role="alert" className="text-sm text-destructive">
          No puedes modificar ni eliminar tu propio rol.
        </p>
      ) : readyDetail && mode !== "delete" ? (
        <RoleForm
          mode={mode}
          initialValues={readyDetail}
          permissions={permissions}
          onOpenChange={onOpenChange}
        />
      ) : null}
    </CrudDialog>
  );
}
