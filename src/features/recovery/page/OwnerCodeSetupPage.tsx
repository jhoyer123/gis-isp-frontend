import {
  skipToken,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { AuthPageLayout } from "@/features/auth/components/AuthPageLayout";
import { useCurrentUser } from "@/features/auth/hooks/useCurrentUser";
import useLogout from "@/features/auth/hooks/useLogout";
import type { AuthenticatedUser } from "@/features/auth/types";
import { Button } from "@/components/ui/button";
import { QueryError, QueryLoading } from "@/components/common/QueryState";
import { ConfirmCode } from "../components/ConfirmCode";
import { GenerateCodeForm } from "../components/GenerateCodeForm";
import { confirmRecoveryCode } from "../recovery.service";
import { initialCodeKey } from "../types";

function OwnerCodeSetup({ user }: { user: AuthenticatedUser }) {
  const queryClient = useQueryClient();
  const logoutMutation = useLogout();
  const currentUser = useCurrentUser();

  const { data: code } = useQuery<string | null>({
    queryKey: initialCodeKey(user.id),
    queryFn: skipToken,
    gcTime: 0,
  });

  const confirmation = useMutation({
    mutationFn: confirmRecoveryCode,
    gcTime: 0,
    onSuccess: () => {
      queryClient.setQueryData(initialCodeKey(user.id), null);
      return queryClient.invalidateQueries({
        queryKey: ["usuario-actual"],
        exact: true,
      });
    },
  });

  return (
    <AuthPageLayout
      title="Protege el acceso del propietario"
      description="Antes de entrar al sistema debes obtener tu código de recuperación y confirmar que lo guardaste."
    >
      <div className="space-y-3">
        {code ? (
          <ConfirmCode
            key={code}
            code={code}
            isPending={confirmation.isPending || logoutMutation.isPending}
            error={confirmation.error}
            onConfirm={() => confirmation.mutate(code)}
            onReplace={() => {
              confirmation.reset();
              queryClient.setQueryData(initialCodeKey(user.id), null);
            }}
          />
        ) : confirmation.isSuccess || confirmation.isPending ? (
          <div className="space-y-3">
            <p
              role="status"
              className="text-sm text-muted-foreground font-sans"
            >
              Código confirmado. Comprobando tu configuración…
            </p>
            <Button
              type="button"
              variant="outline"
              className="w-full"
              disabled={currentUser.isFetching || confirmation.isPending}
              onClick={() => void currentUser.refetch()}
            >
              {currentUser.isFetching ? "Comprobando…" : "Volver a comprobar"}
            </Button>
          </div>
        ) : (
          <GenerateCodeForm
            twoFactorEnabled={user.dosFactoresHabilitado}
            onGenerated={(code) =>
              queryClient.setQueryData(initialCodeKey(user.id), code)
            }
          />
        )}
        <Button
          type="button"
          variant="outline"
          className="w-full cursor-pointer py-5 text-md"
          disabled={confirmation.isPending || logoutMutation.isPending}
          onClick={() => logoutMutation.mutate()}
        >
          {logoutMutation.isPending ? "Cerrando sesión…" : "Cerrar sesión"}
        </Button>
      </div>
    </AuthPageLayout>
  );
}


// Componente principal de la página de configuración del código de recuperación del propietario
export default function OwnerCodeSetupPage() {
  const {
    data: user,
    isPending,
    isError,
    isFetching,
    error,
    refetch,
  } = useCurrentUser();
  if (isError) {
    return (
      <QueryError
        message="No se pudo cargar tu cuenta."
        error={error}
        isRetrying={isFetching}
        onRetry={() => void refetch()}
      />
    );
  }
  if (isPending) return <QueryLoading message="Cargando tu cuenta…" />;
  return <OwnerCodeSetup user={user} />;
}
