import { QueryError } from "@/components/common/QueryState";

export function RouteError() {
  return (
    <QueryError
      message="Ocurrió un error inesperado al mostrar la página. Vuelve a intentarlo."
      onRetry={() => window.location.reload()}
    />
  );
}
