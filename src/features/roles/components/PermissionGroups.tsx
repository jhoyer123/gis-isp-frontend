import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import type { Permission } from "../types";
import { hasValidPermissionDependencies } from "../permissionDependencies";

type PermissionGroupsProps = {
  permissions: Permission[];
  selected: string[];
  disabled?: boolean;
  onToggle?: (code: string, checked: boolean) => void;
};

export function PermissionGroups({
  permissions,
  selected,
  disabled,
  onToggle,
}: PermissionGroupsProps) {
  const PermissionItem = onToggle ? "label" : "div";

  // Agrupa los permisos por sección utilizando el primer segmento del código de permiso
  const groups = permissions.reduce<Record<string, Permission[]>>(
    (result, permission) => {
      const section = permission.codigo.split("_")[0];
      (result[section] ??= []).push(permission);
      return result;
    },
    {},
  );

  return (
    <div className="space-y-5">
      {onToggle && (
        <>
          <p className="text-xs text-muted-foreground">
            Las acciones administrativas requieren el permiso Ver de su módulo.
            Al quitar Ver, se quitan también sus permisos dependientes.
          </p>
          {!hasValidPermissionDependencies(selected) && (
            <p role="alert" className="text-sm text-destructive">
              Selecciona Ver en los módulos con acciones administrativas o quita
              esas acciones antes de guardar.
            </p>
          )}
        </>
      )}
      {Object.entries(groups).map(([code, items]) => (
        <section
          key={code}
          className="space-y-2"
          aria-label={`Permisos de ${code}`}
        >
          <h3 className="text-sm font-semibold capitalize font-heading">
            {code.toLocaleLowerCase("es")}
          </h3>
          <div className="space-y-2">
            {items?.map((permission) => (
              <PermissionItem
                key={permission.codigo}
                className={cn(
                  "flex items-center gap-3 rounded-lg border p-3",
                  onToggle && "cursor-pointer hover:bg-muted/50",
                )}
              >
                {onToggle && (
                  <Checkbox
                    checked={selected.includes(permission.codigo)}
                    disabled={disabled}
                    onCheckedChange={(checked) =>
                      onToggle(permission.codigo, checked === true)
                    }
                  />
                )}
                <span className="min-w-0 space-y-1">
                  <span className="block font-medium font-heading wrap-break-word">
                    {permission.nombre}
                  </span>
                  <span className="block text-xs text-muted-foreground wrap-break-words font-sans">
                    {permission.descripcion ? ` ${permission.descripcion}` : ""}
                  </span>
                </span>
              </PermissionItem>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
