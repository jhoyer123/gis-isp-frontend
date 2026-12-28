import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, Loader2, ShieldCheck } from "lucide-react";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import useVerifyTwoFactor from "../hooks/useVerifyTwoFactor";
import { getFriendlyErrorMessage } from "@/utils/errorHandler";
import { twoFactorSchema, type TwoFactorInput } from "../auth.schema";

function TwoFactorForm() {
  // Formulario de verificación en dos pasos (2FA)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TwoFactorInput>({
    resolver: zodResolver(twoFactorSchema),
    defaultValues: {
      codigo: "",
    },
  });

  // Hook de la mutación
  const { mutate, isPending, error } = useVerifyTwoFactor();
  // Función para manejar el envío del formulario
  const handleSubmitForm = (data: TwoFactorInput) => {
    mutate(data.codigo);
  };

  return (
    <form onSubmit={handleSubmit(handleSubmitForm)} className="space-y-5">
      <div className="flex justify-center">
        <div className="flex size-12 items-center justify-center rounded-full bg-primary/10">
          <ShieldCheck className="size-6 text-primary" />
        </div>
      </div>

      <div className="space-y-1 text-center">
        <h2 className="text-xl font-semibold font-heading">
          Verificación en dos pasos
        </h2>

        <p className="text-sm text-muted-foreground font-sans">
          Ingresa el código de tu aplicación de autenticación o un código de
          respaldo.
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="codigo">Código de autenticación</Label>

        <Input
          id="codigo"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          placeholder="000000"
          maxLength={20}
          aria-invalid={!!errors.codigo}
          className="h-11 text-center font-mono text-lg tracking-[0.4em]"
          {...register("codigo")}
        />

        {errors.codigo && (
          <p className="text-xs font-medium text-destructive">
            {errors.codigo.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        className="w-full py-5 text-md cursor-pointer font-sans"
        disabled={isPending}
      >
        {isPending ? (
          <>
            <Loader2 className="size-5 animate-spin" />
            Verificando...
          </>
        ) : (
          "Verificar"
        )}
      </Button>

      {error && (
        <div className="flex items-center justify-center gap-2 rounded bg-red-100 p-3 text-center text-sm">
          <AlertCircle className="size-4 shrink-0 text-destructive" />
          <p className="text-destructive">{getFriendlyErrorMessage(error)}</p>
        </div>
      )}
    </form>
  );
}

export default TwoFactorForm;
