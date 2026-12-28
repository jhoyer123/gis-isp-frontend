import type { UserStatus } from "./types";

export const statusConfig: Record<UserStatus, { label: string; className: string }> = {
  ACTIVO: { label: "Activo", className: "border-border bg-muted text-foreground" },
  INACTIVO: { label: "Inactivo", className: "border-border bg-muted text-muted-foreground" },
  SUSPENDIDO: { label: "Suspendido", className: "border-destructive/40 bg-destructive/10 text-destructive" },
};
