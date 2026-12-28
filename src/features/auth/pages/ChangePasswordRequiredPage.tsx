import { AlertCircle, ShieldCheck } from "lucide-react";
import { FormPasswordField } from "@/components/common/FormPasswordField";
import { Button } from "@/components/ui/button";
import { getFriendlyErrorMessage } from "@/utils/errorHandler";
import { AuthPageLayout } from "../components/AuthPageLayout";
import { useRequiredPasswordChange } from "../hooks/useRequiredPasswordChange";

export default function ChangePasswordRequiredPage() {
  // Hook personalizado para manejar la lógica de cambio de contraseña requerida
  const {
    control,
    onSubmit,
    onLogout,
    needsCode,
    isBusy,
    isSaving,
    isLoggingOut,
    submitError,
  } = useRequiredPasswordChange();

  return (
    <AuthPageLayout
      title="Configura tu nueva contraseña"
      description={
        needsCode
          ? "Paso 1 de 2: cambia tu contraseña inicial antes de generar tu código de respaldo."
          : "Cambia tu contraseña temporal para acceder al sistema."
      }
    >
      <form
        onSubmit={onSubmit}
        className="space-y-5"
        aria-busy={isBusy}
        noValidate
      >
        <FormPasswordField
          control={control}
          name="nuevaContrasena"
          label="Nueva contraseña"
          autoComplete="new-password"
          required
          disabled={isBusy}
          description="Mínimo 8 caracteres, con mayúscula, minúscula, número y un símbolo permitido."
        />
        <FormPasswordField
          control={control}
          name="confirmarContrasena"
          label="Confirmar nueva contraseña"
          autoComplete="new-password"
          required
          disabled={isBusy}
        />
        {submitError !== null && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-md border border-destructive/20 bg-destructive/10 p-3 text-sm text-destructive"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0" />
            <span>{getFriendlyErrorMessage(submitError)}</span>
          </div>
        )}
        <div className="flex items-center justify-center gap-2.5 rounded-lg border bg-muted/50 p-3 text-sm text-muted-foreground">
          <ShieldCheck className="size-4 shrink-0 text-primary" />
          <p className="text-sm text-muted-foreground font-sans text-center">
            Cuando guardes, tendrás que volver a ingresar con tu nueva
            contraseña.
          </p>
        </div>
        <Button
          type="submit"
          className="w-full cursor-pointer"
          disabled={isBusy}
        >
          {isSaving ? "Guardando..." : "Guardar y continuar"}
        </Button>
        <Button
          type="button"
          variant="ghost"
          className="w-full cursor-pointer"
          disabled={isBusy}
          onClick={onLogout}
        >
          {isLoggingOut ? "Cerrando sesión..." : "Cerrar sesión"}
        </Button>
      </form>
    </AuthPageLayout>
  );
}
