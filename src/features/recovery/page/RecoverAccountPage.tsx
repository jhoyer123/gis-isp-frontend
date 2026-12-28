import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import type { z } from "zod";
import { FormPasswordField } from "@/components/common/FormPasswordField";
import { FormTextField } from "@/components/common/FormTextField";
import { Button } from "@/components/ui/button";
import { buttonVariants } from "@/components/ui/button";
import { AuthPageLayout } from "@/features/auth/components/AuthPageLayout";
import { getFriendlyErrorMessage } from "@/utils/errorHandler";
import { ConfirmCode } from "../components/ConfirmCode";
import { resetRecoverySchema, verifyRecoverySchema } from "../recovery.schema";
import {
  confirmRecoveredCode,
  resetRecoveryPassword,
  verifyRecovery,
} from "../recovery.service";
import { AlertCircle } from "lucide-react";
import type { VerifyRecoveryInput } from "../types";

// Tipos de los valores que recibe cada formulario, inferidos de los esquemas Zod
type VerifyInput = z.infer<typeof verifyRecoverySchema>;
type PasswordInput = z.infer<typeof resetRecoverySchema>;

export default function RecoverAccountPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Token de la sesión temporal que autoriza el cambio de contraseña
  const [session, setSession] = useState<{ token: string } | null>(null);

  // Nuevo código de recuperación y token para confirmar que el usuario lo guardó
  const [pendingCode, setPendingCode] = useState<{
    codigo: string;
    token: string;
  } | null>(null);

  // Cuenta regresiva de la sesión temporal de recuperación
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  useEffect(() => {
    if (!session) return;
    const timer = window.setInterval(
      () => setRemainingSeconds((seconds) => Math.max(0, seconds - 1)),
      1000,
    );
    return () => window.clearInterval(timer);
  }, [session]);

  // Formulario para verificar el código de recuperación y, si corresponde, el segundo factor
  const verificationForm = useForm<VerifyInput>({
    resolver: zodResolver(verifyRecoverySchema),
    defaultValues: { nombreUsuario: "", codigo: "", segundoFactor: "" },
  });

  // Formulario para cambiar la contraseña después de la verificación
  const passwordForm = useForm<PasswordInput>({
    resolver: zodResolver(resetRecoverySchema),
    defaultValues: { nuevaContrasena: "", confirmarContrasena: "" },
  });

  // Mutación para verificar los datos del propietario e iniciar la sesión temporal
  const verification = useMutation({
    mutationFn: verifyRecovery,
    onSuccess: ({ token, expiraEn }) => {
      verificationForm.reset();
      setRemainingSeconds(expiraEn);
      setSession({ token });
    },
  });

  // Envía los datos de verificación para recuperar la cuenta
  const handleVerification = (values: VerifyRecoveryInput) => {
    const payload = {
      ...values,
      segundoFactor: values.segundoFactor?.trim() || undefined,
    };
    verification.mutate(payload);
  };

  // Mutación para cambiar la contraseña y pasar a la confirmación del nuevo código
  const reset = useMutation({
    mutationFn: resetRecoveryPassword,
    onSuccess: ({ codigo, tokenConfirmacion }) => {
      passwordForm.reset();
      setSession(null);
      setPendingCode({ codigo, token: tokenConfirmacion });
    },
  });

  // Envía las contraseñas junto al token si la sesión sigue vigente
  const handleResetPassword = (values: PasswordInput) => {
    if (!session || remainingSeconds <= 0) return;
    reset.mutate({ ...values, token: session.token });
  };

  // Mutación para confirmar el guardado del nuevo código y finalizar la recuperación
  const confirmation = useMutation({
    mutationFn: ({ token, codigo }: { token: string; codigo: string }) =>
      confirmRecoveredCode(token, codigo),
    onSuccess: () => {
      setPendingCode(null);
      queryClient.clear();
      toast.success(
        "Recuperación completada. Inicia sesión con tu nueva contraseña.",
      );
      navigate("/login", { replace: true });
    },
  });

  // Cierra la sesión temporal y limpia las mutaciones para volver a verificar
  const restart = () => {
    setSession(null);
    verification.reset();
    reset.reset();
  };

  return (
    <AuthPageLayout
      title={
        pendingCode
          ? "Guarda tu nuevo código"
          : session
            ? "Crea una nueva contraseña"
            : "Recupera tu cuenta"
      }
      description={
        pendingCode
          ? "La contraseña cambió. Guarda y confirma este código para terminar la recuperación."
          : session
            ? "La verificación es temporal. Completa el cambio antes de que venza."
            : "Usa el código de recuperación del propietario y, si corresponde, tu segundo factor."
      }
    >
      {pendingCode ? (
        /* Etapa final: confirmar el guardado del nuevo código de recuperación */
        <ConfirmCode
          code={pendingCode.codigo}
          isPending={confirmation.isPending}
          error={confirmation.error}
          onConfirm={() => confirmation.mutate(pendingCode)}
          expirationMessage="Confírmalo antes de que venza la sesión temporal. Este código no se puede volver a consultar."
        />
      ) : session ? (
        /* Segunda etapa: cambiar la contraseña con la sesión temporal */
        <form
          className="space-y-5"
          aria-busy={reset.isPending}
          noValidate
          onSubmit={passwordForm.handleSubmit(handleResetPassword)}
        >
          <p className="text-sm text-muted-foreground">
            Tiempo aproximado restante: {Math.ceil(remainingSeconds / 60)} min.
          </p>
          <FormPasswordField
            control={passwordForm.control}
            name="nuevaContrasena"
            label="Nueva contraseña"
            autoComplete="new-password"
            required
            disabled={reset.isPending}
            description="Mínimo 8 caracteres, con mayúscula, minúscula, número y un símbolo permitido."
          />
          <FormPasswordField
            control={passwordForm.control}
            name="confirmarContrasena"
            label="Confirmar contraseña"
            autoComplete="new-password"
            required
            disabled={reset.isPending}
          />
          {reset.error && (
            <p role="alert" className="text-sm text-destructive">
              {getFriendlyErrorMessage(reset.error)}
            </p>
          )}
          {remainingSeconds <= 0 && (
            <p role="alert" className="text-sm text-destructive">
              La verificación venció. Vuelve a verificar tus datos.
            </p>
          )}
          <Button
            type="submit"
            className="w-full cursor-pointer"
            disabled={reset.isPending || remainingSeconds <= 0}
          >
            {reset.isPending ? "Cambiando contraseña…" : "Cambiar contraseña"}
          </Button>
          <Button
            type="button"
            variant="ghost"
            className="w-full"
            disabled={reset.isPending}
            onClick={restart}
          >
            Volver a verificar
          </Button>
        </form>
      ) : (
        /* Primera etapa: verificar los datos de recuperación de la cuenta */
        <form
          className="space-y-5"
          aria-busy={verification.isPending}
          noValidate
          onSubmit={verificationForm.handleSubmit(handleVerification)}
        >
          <FormTextField
            control={verificationForm.control}
            name="nombreUsuario"
            label="Nombre de usuario"
            autoComplete="username"
            maxLength={100}
            required
            disabled={verification.isPending}
          />
          <FormTextField
            control={verificationForm.control}
            name="codigo"
            label="Código de recuperación"
            maxLength={100}
            required
            disabled={verification.isPending}
          />
          <FormTextField
            control={verificationForm.control}
            name="segundoFactor"
            label="Código 2FA (si corresponde)"
            autoComplete="one-time-code"
            maxLength={100}
            disabled={verification.isPending}
          />
          {verification.error && (
            <div className="flex items-center justify-center bg-red-100 p-3 rounded text-sm text-center">
              <AlertCircle className="inline-block text-destructive size-8 mr-2" />
              <p role="alert" className="text-sm text-destructive">
                {getFriendlyErrorMessage(verification.error)}
              </p>
            </div>
          )}
          <Button
            type="submit"
            className="w-full cursor-pointer"
            disabled={verification.isPending}
          >
            {verification.isPending ? "Verificando…" : "Recuperar cuenta"}
          </Button>
          <Link
            to="/login"
            className={buttonVariants({
              variant: "ghost",
              className: "w-full",
            })}
          >
            Volver al inicio de sesión
          </Link>
        </form>
      )}
    </AuthPageLayout>
  );
}
