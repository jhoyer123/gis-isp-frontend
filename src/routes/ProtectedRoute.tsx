import { useCurrentUser } from "@/features/auth/hooks/useCurrentUser";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { isAxiosError } from "axios";
import { Button } from "@/components/ui/button";
import {
  getPendingSetupRoute,
  REQUIRED_PASSWORD_CHANGE_ROUTE,
  OWNER_CODE_SETUP_ROUTE,
} from "@/features/auth/initialSetup";

export const ProtectedRoute = () => {
  const {
    data: user,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
    isPaused,
  } = useCurrentUser();

  const { pathname } = useLocation();

  if (isPending) {
    return (
      <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3 text-center">
          <Loader2 className="size-8 animate-spin text-primary" />
          <p className="text-sm font-medium text-muted-foreground animate-pulse">
            {isPaused ? "Esperando conexión para verificar tu sesión..." : "Entrando al sistema..."}
          </p>
        </div>
      </div>
    );
  }

  if (isError && !(isAxiosError(error) && error.response?.status === 401)) {
    const isOffline = isAxiosError(error) && !error.response;

    return (
      <main className="flex min-h-svh items-center justify-center bg-background px-4">
        <div className="w-full max-w-md space-y-4 text-center">
          <p role="alert" className="text-sm text-muted-foreground">
            {isOffline
              ? "No se pudo conectar con el servidor. Verifica tu conexión e inténtalo de nuevo."
              : "Ocurrió un error al verificar tu sesión. Inténtalo de nuevo."}
          </p>
          <Button disabled={isFetching} onClick={() => void refetch()}>
            {isFetching ? "Comprobando…" : "Reintentar"}
          </Button>
        </div>
      </main>
    );
  }

  if (!user || isError) {
    return <Navigate to="/login" replace />;
  }

  const pendingRoute = getPendingSetupRoute(user);
  if (pendingRoute && pathname !== pendingRoute) {
    return <Navigate to={pendingRoute} replace />;
  }

  if (
    !pendingRoute &&
    [REQUIRED_PASSWORD_CHANGE_ROUTE, OWNER_CODE_SETUP_ROUTE].includes(pathname)
  ) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};
