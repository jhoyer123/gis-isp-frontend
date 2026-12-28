import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ShieldAlert } from "lucide-react";
import { FormPasswordField } from "@/components/common/FormPasswordField";
import {
  disable2FASchema,
  type Disable2FAInput,
} from "@/features/profile/profile.schema";
import { Label } from "@/components/ui/label";

interface Props {
  onDisable: (data: Disable2FAInput) => Promise<void>;
  onCancel: () => void;
  isPending: boolean;
}

export function Disable2FAForm({ onDisable, onCancel, isPending }: Props) {
  // Formulario para desactivar la autenticación de dos factores
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Disable2FAInput>({
    resolver: zodResolver(disable2FASchema),
    defaultValues: { password: "", codigo: "" },
  });

  return (
    <form onSubmit={handleSubmit(onDisable)} className="space-y-5">
      <div className="flex gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-4">
        <ShieldAlert className="mt-0.5 size-5 shrink-0 text-destructive" />
        <div className="min-w-0 space-y-1">
          <h3 className="text-sm font-medium">
            ¿Desactivar la verificación en dos pasos?
          </h3>
          <p className="text-sm text-muted-foreground">
            Tu cuenta quedará protegida solo con tu contraseña. Para confirmar
            que eres tú, ingresa tu contraseña y un código de tu app de
            autenticación.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormPasswordField
          control={control}
          name="password"
          label="Contraseña actual"
          autoComplete="current-password"
          placeholder="••••••••"
          description="La que usas para iniciar sesión."
          className="min-w-0"
        />

        <div className="min-w-0 space-y-2">
          <Label htmlFor="code-disable">Código de verificación</Label>
          <Input
            id="code-disable"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            placeholder="000000"
            aria-invalid={!!errors.codigo}
            aria-describedby={
              errors.codigo ? "code-disable-error" : "code-disable-hint"
            }
            className="font-mono tracking-[0.3em]"
            {...register("codigo")}
          />
          {errors.codigo ? (
            <p
              id="code-disable-error"
              role="alert"
              className="text-xs text-destructive"
            >
              {errors.codigo.message}
            </p>
          ) : (
            <p id="code-disable-hint" className="text-xs text-muted-foreground">
              6 dígitos de tu app. Cambia cada 30 segundos.
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <Button
          type="submit"
          variant="destructive"
          disabled={isPending}
          className="w-full cursor-pointer sm:w-auto"
        >
          {isPending ? "Desactivando…" : "Desactivar verificación"}
        </Button>
        <Button
          type="button"
          variant="ghost"
          onClick={onCancel}
          className="w-full cursor-pointer sm:w-auto"
        >
          Cancelar
        </Button>
      </div>
    </form>
  );
}
