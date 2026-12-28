import { Loader2, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { isAccessDeniedError } from "@/utils/errorHandler";

export function QueryLoading({ message }: { message: string }) {
  return (
    <div
      role="status"
      className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-muted-foreground"
    >
      <Loader2 className="size-8 motion-safe:animate-spin" />
      <p className="text-sm font-medium">{message}</p>
    </div>
  );
}

export function QueryError({
  message,
  error,
  isRetrying = false,
  onRetry,
}: {
  message: string;
  error?: unknown;
  isRetrying?: boolean;
  onRetry: () => void;
}) {
  if (isAccessDeniedError(error)) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-sm">
        <div
          role="alert"
          className="mx-auto flex items-center w-full max-w-3xl flex-col gap-3 rounded-xl border border-border bg-card p-4 text-sm text-card-foreground sm:p-5"
        >
          <div className="flex items-center gap-2">
            <ShieldAlert
              aria-hidden="true"
              className="size-5 shrink-0 text-destructive"
            />
            <h2 className="font-semibold">Acceso denegado</h2>
          </div>
          <p className="font-medium">
            No tienes autorización para realizar esta operación.
          </p>
          <p className="text-muted-foreground">
            Si consideras que necesitas acceder a esta funcionalidad, contacta
            con el administrador del sistema.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-sm">
      <p role="alert" className="text-destructive">
        {message}
      </p>
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={isRetrying}
        onClick={onRetry}
        className="cursor-pointer"
      >
        {isRetrying ? "Reintentando..." : "Reintentar"}
      </Button>
    </div>
  );
}
