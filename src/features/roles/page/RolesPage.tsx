import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { QueryError, QueryLoading } from "@/components/common/QueryState";

import { SearchInput } from "@/components/common/SearchInput";
import {
  DataTable,
  useServerDataTable,
  useTableQueryState,
} from "@/components/common/data-table";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/features/auth/hooks/useCurrentUser";
import { useCrudDialog } from "@/hooks/useCrudDialog";
import { useRolesQuery } from "../hooks/useRolesQuery";
import { RoleDialog } from "../components/RoleDialog";
import { RolePermissionsSheet } from "../components/RolePermissionsSheet";
import { usePermissionsQuery } from "../hooks/usePermissionsQueries";
import type { RoleListItem } from "../types";
import { createRolesColumns } from "../roleColumns";
import { isAccessDeniedError } from "@/utils/errorHandler";

const EMPTY: RoleListItem[] = [];

export function RolesPage() {
  const tableQuery = useTableQueryState();

  const dialog = useCrudDialog<RoleListItem>();
  const [permissionsRole, setPermissionsRole] = useState<RoleListItem | null>(
    null,
  );

  // obtener roles
  const roles = useRolesQuery(tableQuery.params);

  // obtener permisos
  const catalog = usePermissionsQuery();

  // obtener usuario actual y sus permisos
  const currentUser = useCurrentUser();
  const permissions = currentUser.data?.permisos;
  const currentRoleName = currentUser.data?.rol;
  const queryError =
    [roles.error, catalog.error, currentUser.error].find(isAccessDeniedError) ??
    roles.error ??
    catalog.error ??
    currentUser.error;

  const canView = permissions?.includes("ROL_VER") ?? false;
  const canCreate = permissions?.includes("ROL_CREAR") ?? false;
  const canEdit = permissions?.includes("ROL_EDITAR") ?? false;
  const canDelete = permissions?.includes("ROL_ELIMINAR") ?? false;

  // Columns
  const columns = useMemo(
    () =>
      createRolesColumns({
        onView: dialog.openView,
        onEdit: dialog.openUpdate,
        onDelete: dialog.openDelete,
        onPermissions: setPermissionsRole,
        canView,
        canEdit,
        canDelete,
        currentRoleName,
      }),
    [
      dialog.openDelete,
      dialog.openUpdate,
      dialog.openView,
      canView,
      canEdit,
      canDelete,
      currentRoleName,
    ],
  );

  // Definir la tabla
  const table = useServerDataTable({
    columns,
    data: roles.data?.content ?? EMPTY,
    rowCount: roles.data?.page?.totalElements ?? 0,
    tableQuery,
  });

  // Manejo de estados de error
  if (roles.isError || catalog.isError || currentUser.isError) {
    return (
      <QueryError
        message="Error al cargar los roles y permisos."
        error={queryError}
        isRetrying={
          roles.isFetching || catalog.isFetching || currentUser.isFetching
        }
        onRetry={() => {
          if (roles.isError) void roles.refetch();
          if (catalog.isError) void catalog.refetch();
          if (currentUser.isError) void currentUser.refetch();
        }}
      />
    );
  }

  // Manejo de estados de carga
  if (roles.isPending || catalog.isPending || currentUser.isPending) {
    const isPaused = roles.isPaused || catalog.isPaused || currentUser.isPaused;
    return (
      <QueryLoading
        message={
          isPaused ? "Esperando conexión..." : "Cargando roles y permisos..."
        }
      />
    );
  }

  return (
    <section className="mx-auto min-w-0 w-full space-y-3.5 p-2 lg:p-3">
      <div>
        <h2 className="text-xl font-bold tracking-tight font-heading text-foreground">
          Roles
        </h2>
        <p className="text-sm text-muted-foreground font-sans">
          Aquí puedes ver y administrar los roles del sistema.
        </p>
      </div>

      <div className="flex flex-col gap-2 md:flex-row md:justify-between">
        <SearchInput
          placeholder="Buscar roles..."
          onChange={tableQuery.setSearch}
        />
        {canCreate && (
          <Button
            onClick={dialog.openCreate}
            disabled={catalog.isPending || catalog.isError}
            className="flex items-center gap-2 cursor-pointer"
          >
            <Plus />
            Crear rol
          </Button>
        )}
      </div>

      <DataTable
        table={table}
        isLoading={roles.isFetching}
        tableClassName="table-fixed [&_th:nth-child(1)]:w-[20%] [&_th:nth-child(2)]:w-[45%] [&_th:nth-child(3)]:w-[23%] [&_th:nth-child(4)]:w-[12%]"
      />

      {dialog.mode &&
        ((dialog.mode === "create" && canCreate) ||
          (dialog.mode === "view" && canView) ||
          (dialog.mode === "update" && canEdit) ||
          (dialog.mode === "delete" && canDelete)) && (
          <RoleDialog
            key={`${dialog.mode}-${dialog.item?.id ?? "new"}`}
            open={dialog.isOpen}
            onOpenChange={(open) => {
              if (!open) dialog.close();
            }}
            mode={dialog.mode}
            role={dialog.item ?? undefined}
            permissions={catalog.data}
            currentRoleName={currentUser.data.rol}
          />
        )}
      {permissionsRole && canEdit && (
        <RolePermissionsSheet
          key={permissionsRole.id}
          role={permissionsRole}
          onClose={() => setPermissionsRole(null)}
          permissions={catalog.data}
          currentRoleName={currentUser.data.rol}
        />
      )}
    </section>
  );
}

export default RolesPage;
