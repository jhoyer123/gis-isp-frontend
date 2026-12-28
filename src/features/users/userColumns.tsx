import { createColumnHelper } from "@tanstack/react-table";
import { Eye, KeyRound, Lock, MoreHorizontal, Pencil, Trash2 } from "lucide-react";

import {
  DataTableColumnHeader,
  type DataTableFeatures,
} from "@/components/common/data-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { UserListItem } from "./types";
import { statusConfig } from "./utils";

type UsersColumnsProps = {
  onView: (user: UserListItem) => void;
  onEdit: (user: UserListItem) => void;
  onDelete: (user: UserListItem) => void;
  onResetPassword: (user: UserListItem) => void;
  currentUserId: string;
  canView: boolean;
  canEdit: boolean;
  canDelete: boolean;
  canResetPassword: boolean;
};

const columnHelper = createColumnHelper<DataTableFeatures, UserListItem>();

export function createUsersColumns({
  onView,
  onEdit,
  onDelete,
  onResetPassword,
  currentUserId,
  canView,
  canEdit,
  canDelete,
  canResetPassword,
}: UsersColumnsProps) {
  const hasActions = canView || canEdit || canDelete || canResetPassword;
  const columns = columnHelper.columns([
    columnHelper.accessor("nombreUsuario", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Usuario" />
      ),
      cell: ({ getValue, row }) => (
        <span className="block truncate font-medium" title={getValue()}>
          {getValue()}
          {currentUserId === row.original.id && (
            <Badge variant="secondary" className="ml-2">
              Tú
            </Badge>
          )}
        </span>
      ),
      enableSorting: true,
    }),
    columnHelper.accessor("nombres", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Nombres" />
      ),
      cell: ({ getValue }) => (
        <span className="block truncate" title={getValue()}>
          {getValue()}
        </span>
      ),
      enableSorting: true,
    }),
    columnHelper.accessor("apellidos", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Apellidos" />
      ),
      cell: ({ getValue }) => (
        <span className="block truncate" title={getValue()}>
          {getValue()}
        </span>
      ),
      enableSorting: true,
    }),
    columnHelper.accessor("nombreRol", {
      header: "Rol",
      cell: ({ getValue }) => (
        <span className="block truncate" title={getValue()}>
          <Badge className="bg-role text-role-foreground">{getValue()}</Badge>
        </span>
      ),
      enableSorting: false,
    }),
    columnHelper.accessor("estado", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Estado" />
      ),
      cell: ({ getValue }) => {
        const config = statusConfig[getValue()];
        return (
          <Badge variant="outline" className={config.className}>
            {config.label}
          </Badge>
        );
      },
      enableSorting: true,
    }),
    columnHelper.display({
      id: "actions",
      header: () => <div className="text-center">Acciones</div>,
      cell: ({ row }) => {
        if (row.original.esPropietario && currentUserId !== row.original.id) {
          return (
            <span
              className="flex h-7 items-center justify-center text-muted-foreground"
              title="Usuario propietario protegido"
            >
              <Lock className="size-4" aria-hidden="true" />
              <span className="sr-only">Usuario propietario protegido</span>
            </span>
          );
        }

        const canResetUserPassword =
          canResetPassword && currentUserId !== row.original.id;

        return canView || canEdit || canDelete || canResetUserPassword ? (
          <div className="flex justify-center">
            <DropdownMenu>
              <DropdownMenuTrigger
                render={<Button variant="ghost" size="icon-sm" />}
                aria-label={`Acciones de ${row.original.nombreUsuario}`}
              >
                <MoreHorizontal />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-auto">
                {canView && (
                  <DropdownMenuItem onClick={() => onView(row.original)}>
                    <Eye className="mr-2 size-4" /> Ver detalles
                  </DropdownMenuItem>
                )}
                {canEdit && (
                  <DropdownMenuItem onClick={() => onEdit(row.original)}>
                    <Pencil className="mr-2 size-4" /> Editar
                  </DropdownMenuItem>
                )}
                {canResetUserPassword && (
                  <DropdownMenuItem onClick={() => onResetPassword(row.original)}>
                    <KeyRound className="mr-2 size-4" /> Restablecer contraseña
                  </DropdownMenuItem>
                )}
                {canDelete && (canView || canEdit || canResetUserPassword) && (
                  <DropdownMenuSeparator />
                )}
                {canDelete && (
                  <DropdownMenuItem
                    className="text-destructive focus:text-destructive"
                    disabled={currentUserId === row.original.id}
                    onClick={() => onDelete(row.original)}
                  >
                    <Trash2 className="mr-2 size-4" /> Eliminar
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        ) : null;
      },
      enableSorting: false,
    }),
  ]);

  return hasActions
    ? columns
    : columns.filter((column) => column.id !== "actions");
}
