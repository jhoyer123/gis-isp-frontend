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
import { useRolesForFormQuery } from "@/features/roles/hooks/useRolesForFormQuery";
import { useCrudDialog } from "@/hooks/useCrudDialog";
import { ResetPasswordDialog } from "../components/ResetPasswordDialog";
import { TemporaryPasswordDialog } from "../components/TemporaryPasswordDialog";
import { UserDialog } from "../components/UserDialog";
import { useUsersQuery } from "../hooks/useUsersQuery";
import type {
  TemporaryPasswordResponse,
  UserListItem,
  UserStatus,
} from "../types";
import { createUsersColumns } from "../userColumns";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  SelectLabel,
  SelectGroup,
} from "@/components/ui/select";
import { isAccessDeniedError } from "@/utils/errorHandler";

const EMPTY: UserListItem[] = [];
const ESTADO_OPTIONS = [
  { label: "Todos", value: null },
  { label: "Activo", value: "ACTIVO" },
  { label: "Inactivo", value: "INACTIVO" },
  { label: "Suspendido", value: "SUSPENDIDO" },
];

export function UsersPage() {
  // Estado de la tabla y filtros
  const tableQuery = useTableQueryState();
  const [status, setStatus] = useState<UserStatus | undefined>(undefined);

  // Query Obtener los usuarios
  const users = useUsersQuery({ ...tableQuery.params, status });

  // Query Obtener los roles
  const roles = useRolesForFormQuery();

  // Obtener el usuario actual
  const currentUser = useCurrentUser();
  const queryError =
    [users.error, roles.error, currentUser.error].find(isAccessDeniedError) ??
    users.error ??
    roles.error ??
    currentUser.error;

  // Diálogo para crear, editar, ver y eliminar usuarios
  const dialog = useCrudDialog<UserListItem>();
  const [resetTarget, setResetTarget] = useState<UserListItem | null>(null);
  const [credentials, setCredentials] =
    useState<TemporaryPasswordResponse | null>(null);

  // Permisos del usuario actual
  const permissions = currentUser.data?.permisos;
  const canView = permissions?.includes("USUARIO_VER") ?? false;
  const canCreate = permissions?.includes("USUARIO_CREAR") ?? false;
  const canEdit = permissions?.includes("USUARIO_EDITAR") ?? false;
  const canDelete = permissions?.includes("USUARIO_ELIMINAR") ?? false;
  const canResetPassword =
    permissions?.includes("USUARIO_RESTABLECER_CONTRASENA") ?? false;

  // Columnas de la tabla
  const columns = useMemo(
    () =>
      createUsersColumns({
        onView: dialog.openView,
        onEdit: dialog.openUpdate,
        onDelete: dialog.openDelete,
        onResetPassword: setResetTarget,
        currentUserId: currentUser?.data?.id ?? "",
        canView,
        canEdit,
        canDelete,
        canResetPassword,
      }),
    [
      dialog.openView,
      dialog.openUpdate,
      dialog.openDelete,
      currentUser?.data?.id,
      canView,
      canEdit,
      canDelete,
      canResetPassword,
    ],
  );

  // Tabla de usuarios
  const table = useServerDataTable({
    columns,
    data: users.data?.content ?? EMPTY,
    rowCount: users.data?.page?.totalElements ?? 0,
    tableQuery,
  });

  // Manejo de errores en la carga de datos
  if (users.isError || roles.isError || currentUser.isError) {
    return (
      <QueryError
        message="Error al cargar los usuarios."
        error={queryError}
        isRetrying={
          users.isFetching || roles.isFetching || currentUser.isFetching
        }
        onRetry={() => {
          if (users.isError) void users.refetch();
          if (roles.isError) void roles.refetch();
          if (currentUser.isError) void currentUser.refetch();
        }}
      />
    );
  }

  // Manejo de estado de carga
  if (users.isPending || roles.isPending || currentUser.isPending) {
    const isPaused = users.isPaused || roles.isPaused || currentUser.isPaused;
    return (
      <QueryLoading
        message={isPaused ? "Esperando conexión..." : "Cargando usuarios..."}
      />
    );
  }

  return (
    <section className="mx-auto w-full min-w-0 space-y-3.5 p-2 lg:p-3">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-bold tracking-tight font-heading text-foreground">
          Usuarios
        </h2>
        <p className="text-sm text-muted-foreground font-sans">
          Aquí puedes ver y administrar los usuarios del sistema.
        </p>
      </div>

      <div className="flex flex-col gap-2 md:flex-row md:justify-between">
        <div className="flex flex-col gap-2 md:flex-row md:items-center">
          {/* Buscador */}
          <SearchInput
            placeholder="Buscar usuarios..."
            onChange={tableQuery.setSearch}
            delay={500}
          />
          {/* Filtro por estado */}
          <Select
            items={ESTADO_OPTIONS}
            onValueChange={(value) => {
              setStatus(value === null ? undefined : (value as UserStatus));
              tableQuery.resetPage();
            }}
          >
            <SelectTrigger className="w-full md:w-44">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Estados disponibles</SelectLabel>
                {ESTADO_OPTIONS.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        {canCreate && (
          <Button
            onClick={dialog.openCreate}
            disabled={
              roles.isPending || roles.isError || roles.data?.length === 0
            }
            className="cursor-pointer gap-2"
          >
            <Plus /> Crear usuario
          </Button>
        )}
      </div>
      <DataTable
        table={table}
        isLoading={users.isFetching}
        tableClassName="min-w-225 table-fixed [&_th:nth-child(1)]:w-[18%] [&_th:nth-child(2)]:w-[20%] [&_th:nth-child(3)]:w-[20%] [&_th:nth-child(4)]:w-[18%] [&_th:nth-child(5)]:w-[14%] [&_th:nth-child(6)]:w-[10%]"
      />

      {dialog.mode && (
        <UserDialog
          open={dialog.isOpen}
          mode={dialog.mode}
          user={dialog.item ?? undefined}
          onOpenChange={(open) => {
            if (!open) dialog.close();
          }}
          roles={roles.data ?? []}
          currentUserId={currentUser?.data?.id ?? ""}
          onCreated={(result) =>
            setCredentials({
              id: result.id,
              nombreUsuario: result.nombreUsuario,
              contrasenaTemporal: result.contrasenaTemporal,
            })
          }
        />
      )}
      <ResetPasswordDialog
        user={resetTarget}
        onClose={() => setResetTarget(null)}
        onReset={setCredentials}
      />
      <TemporaryPasswordDialog
        credentials={credentials}
        onClose={() => setCredentials(null)}
      />
    </section>
  );
}

export default UsersPage;
