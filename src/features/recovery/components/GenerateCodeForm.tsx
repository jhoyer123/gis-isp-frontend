import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { FormPasswordField } from "@/components/common/FormPasswordField";
import { FormTextField } from "@/components/common/FormTextField";
import { Button } from "@/components/ui/button";
import { getFriendlyErrorMessage } from "@/utils/errorHandler";
import { codeGenerationSchema } from "../recovery.schema";
import { generateRecoveryCode } from "../recovery.service";
import type { CodeGenerationCredentials } from "../types";

type GenerateCodeFormProps = {
  twoFactorEnabled: boolean;
  onGenerated: (code: string) => void;
  onCancel?: () => void;
};

export function GenerateCodeForm({
  twoFactorEnabled,
  onGenerated,
  onCancel,
}: GenerateCodeFormProps) {
  // Formulario para generar un nuevo código de recuperación
  const { control, handleSubmit, reset } = useForm<CodeGenerationCredentials>({
    resolver: zodResolver(
      codeGenerationSchema.refine(
        (data) => !twoFactorEnabled || Boolean(data.segundoFactor),
        {
          path: ["segundoFactor"],
          message: "Ingresa tu segundo factor",
        },
      ),
    ),
    defaultValues: { contrasena: "", segundoFactor: "" },
  });

  // Mutación para generar un nuevo código de recuperación
  const generation = useMutation({
    mutationFn: generateRecoveryCode,
    gcTime: 0,
    retry: false,
    networkMode: "always",
  });

  return (
    <form
      onSubmit={handleSubmit(({ contrasena, segundoFactor }) => {
        generation.mutate(
          {
            contrasena,
            segundoFactor: twoFactorEnabled ? segundoFactor : undefined,
          },
          {
            onSuccess: ({ codigo }) => {
              reset();
              onGenerated(codigo);
            },
          },
        );
      })}
      className="space-y-5"
      aria-busy={generation.isPending}
    >
      <p className="text-sm text-muted-foreground font-sans">
        Confirma tu identidad para generar un código nuevo. Si recargaste la
        página, el código mostrado anteriormente no se puede volver a consultar.
      </p>
      <FormPasswordField
        control={control}
        name="contrasena"
        label="Contraseña actual"
        autoComplete="current-password"
        required
        disabled={generation.isPending}
      />
      {twoFactorEnabled && (
        <FormTextField
          control={control}
          name="segundoFactor"
          label="Código de la aplicación o de respaldo"
          autoComplete="one-time-code"
          maxLength={100}
          required
          disabled={generation.isPending}
        />
      )}
      {generation.error && (
        <p role="alert" className="text-sm text-destructive">
          {getFriendlyErrorMessage(generation.error)}
        </p>
      )}
      <Button
        type="submit"
        className="w-full cursor-pointer text-md"
        disabled={generation.isPending}
      >
        {generation.isPending
          ? "Generando código…"
          : "Generar código de recuperación"}
      </Button>
      {onCancel && (
        <Button
          type="button"
          variant="outline"
          className="w-full cursor-pointer text-md"
          disabled={generation.isPending}
          onClick={onCancel}
        >
          Cancelar
        </Button>
      )}
    </form>
  );
}
