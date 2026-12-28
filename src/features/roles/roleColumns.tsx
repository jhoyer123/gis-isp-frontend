import { createColumnHelper } from "@tanstack/react-table";
import { Eye, MoreHorizontal, Pencil, ShieldCheck, Trash2 } from "lucide-react";

import {
  DataTableColumnHeader,
  type DataTableFeatures,
} from "@/components/common/data-table";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { RoleListItem } from "./types";

type RoleColumnsProps = {
  onView: (role: RoleListItem) => void;
  onEdit: (role: RoleListItem) => void;
  onDelete: (role: RoleListItem) => void;
  onPermissions: (role: RoleListItem) => void;
  canView: boolean;
  canEdit: boolean;
  canDelete: boolean;
  currentRoleName: string | undefined;
};

const columnHelper = createColumnHelper<DataTableFeatures, RoleListItem>();

const dateFormatter = new Intl.DateTimeFormat("es-BO", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "America/La_Paz",
});

export function createRolesColumns({
  onView,
  onEdit,
  onDelete,
  onPermissions,
  canView,
  canEdit,
  canDelete,
  currentRoleName,
}: RoleColumnsProps) {
  const hasActions = canView || canEdit || canDelete;
  const columns = columnHelper.columns([
    columnHelper.accessor("nombre", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Nombre" />
      ),
      cell: ({ getValue }) => (
        <span className="block truncate font-medium" title={getValue()}>
          {getValue()}
        </span>
      ),
      enableGlobalFilter: true,
      enableSorting: true,
    }),
    columnHelper.accessor("descripcion", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Descripción" />
      ),
      cell: ({ getValue }) => (
        <span
          className="block truncate text-muted-foreground"
          title={getValue() || undefined}
        >
          {getValue() || "â€”"}
        </span>
      ),
      enableSorting: true,
    }),
    columnHelper.accessor("fechaCreacion", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Fecha de creación" />
      ),
      cell: ({ getValue }) => {
        const value = getValue();
        const formatted = value ? dateFormatter.format(new Date(value)) : "—";
        return (
          <span className="block truncate" title={formatted}>
            {formatted}
          </span>
        );
      },
      enableSorting: true,
    }),
    columnHelper.display({
      id: "actions",
      header: () => <div className="text-center">Acciones</div>,
      cell: ({ row }) => {
        const isOwnRole = row.original.nombre === currentRoleName;
        const canEditRole = canEdit && !isOwnRole;
        const canDeleteRole = canDelete && !isOwnRole;

        return canView || canEditRole || canDeleteRole ? (
          <div className="flex justify-center">
            <DropdownMenu>
              <DropdownMenuTrigger
                render={<Button variant="ghost" size="icon-sm" />}
                aria-label={`Acciones de ${row.original.nombre}`}
              >
                <MoreHorizontal />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-auto">
                {canView && (
                  <DropdownMenuItem onClick={() => onView(row.original)}>
                    <Eye className="mr-2 size-4" /> Ver detalles
                  </DropdownMenuItem>
                )}
                {canEditRole && (
                  <>
                    <DropdownMenuItem onClick={() => onEdit(row.original)}>
                      <Pencil className="mr-2 size-4" /> Editar
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => onPermissions(row.original)}
                    >
                      <ShieldCheck className="mr-2 size-4" /> Gestionar permisos
                    </DropdownMenuItem>
                  </>
                )}
                {canDeleteRole && (canView || canEditRole) && (
                  <DropdownMenuSeparator />
                )}
                {canDeleteRole && (
                  <DropdownMenuItem
                    className="text-destructive focus:text-destructive"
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
