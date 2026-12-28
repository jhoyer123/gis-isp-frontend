import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useCurrentUser } from "@/features/auth/hooks/useCurrentUser";

export function PermissionRoute({
  permission,
  children,
}: {
  permission: string;
  children: ReactNode;
}) {
  const { data: user } = useCurrentUser();

  return user?.permisos.includes(permission) ? (
    children
  ) : (
    <Navigate to="/dashboard" replace />
  );
}
