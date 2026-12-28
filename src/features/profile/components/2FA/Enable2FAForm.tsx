import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { QRCodeSVG } from "qrcode.react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Copy, Check } from "lucide-react";
import {
  twoFactorSchema,
  type TwoFactorInput,
} from "@/features/profile/profile.schema";
import type { SetupResponse } from "../../types";
import { getFriendlyErrorMessage } from "@/utils/errorHandler";

interface Props {
  setupData: SetupResponse;
  onConfirm: (code: string) => Promise<void>;
  onCancel: () => void;
  isPending: boolean;
}

// Componente para mostrar el número de paso en la activación de 2FA
function StepNumber({ children }: { children: number }) {
  return (
    <span
      aria-hidden="true"
      className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground"
    >
      {children}
    </span>
  );
}

export function Enable2FAForm({
  setupData,
  onConfirm,
  onCancel,
  isPending,
}: Props) {
  const [copied, setCopied] = useState(false);

  // Formulario para el código de 6 dígito
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<TwoFactorInput>({
    resolver: zodResolver(twoFactorSchema),
    defaultValues: { codigo: "" },
  });

  // Función para manejar el envío del formulario
  const onSubmit = async (data: TwoFactorInput) => {
    try {
      await onConfirm(data.codigo);
    } catch (e) {
      setError("codigo", { message: getFriendlyErrorMessage(e) });
    }
  };

  // Función para copiar la clave secreta al portapapeles
  const copySecret = async () => {
    await navigator.clipboard.writeText(setupData.claveSecreta);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  // Formatear la clave secreta para mostrarla en bloques de 4 caracteres
  const formattedSecret =
    setupData.claveSecreta.match(/.{1,4}/g)?.join(" ") ??
    setupData.claveSecreta;

  return (
    <ol className="space-y-6">
      {/* Paso 1 */}
      <li className="flex gap-3">
        <StepNumber>{1}</StepNumber>
        <div className="min-w-0 flex-1 space-y-4">
          <div className="space-y-1">
            <h3 className="text-sm leading-6 font-medium">
              Escanea el código QR
            </h3>
            <p className="text-sm text-muted-foreground">
              Abre tu app de autenticación (Google Authenticator, Authy, etc.) y
              escanea este código.
            </p>
          </div>

          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
            <div className="shrink-0 rounded-lg border bg-card p-3 shadow-xs">
              <QRCodeSVG
                value={setupData.uriOtpAuth}
                size={160}
                level="M"
                marginSize={0}
                className="size-36 sm:size-40"
              />
            </div>

            <div className="w-full min-w-0 space-y-2 sm:flex-1">
              <p className="text-sm text-muted-foreground">
                ¿No puedes escanearlo? Escribe esta clave en tu app:
              </p>
              <div className="flex items-center gap-2">
                <code className="min-w-0 flex-1 rounded-md border bg-muted/50 px-3 py-2 font-mono text-xs leading-relaxed break-all select-all">
                  {formattedSecret}
                </code>
                <Button
                  type="button"
                  size="icon"
                  variant="outline"
                  onClick={copySecret}
                  className="shrink-0 cursor-pointer"
                  aria-label={copied ? "Clave copiada" : "Copiar clave"}
                  title={copied ? "Clave copiada" : "Copiar clave"}
                >
                  {copied ? (
                    <Check className="size-4" />
                  ) : (
                    <Copy className="size-4" />
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </li>

      {/* Paso 2 */}
      <li className="flex gap-3 border-t pt-6">
        <StepNumber>{2}</StepNumber>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="min-w-0 flex-1 space-y-4"
        >
          <div className="space-y-1">
            <Label htmlFor="code" className="leading-6">
              Ingresa el código de 6 dígitos
            </Label>
            <p id="code-hint" className="text-sm text-muted-foreground">
              Escribe el código que muestra tu app. Cambia cada 30 segundos.
            </p>
          </div>

          <div className="space-y-2">
            <Input
              id="code"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              placeholder="000000"
              aria-invalid={!!errors.codigo}
              aria-describedby={errors.codigo ? "code-error" : "code-hint"}
              className="h-11 text-center font-mono text-lg tracking-[0.4em] sm:max-w-xs"
              {...register("codigo")}
            />
            {errors.codigo && (
              <p
                id="code-error"
                role="alert"
                className="text-xs text-destructive"
              >
                {errors.codigo.message}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <Button
              type="submit"
              disabled={isPending}
              className="w-full cursor-pointer sm:w-auto"
            >
              {isPending ? "Verificando…" : "Confirmar y activar"}
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={onCancel}
              disabled={isPending}
              className="w-full cursor-pointer sm:w-auto"
            >
              Cancelar
            </Button>
          </div>
        </form>
      </li>
    </ol>
  );
}
