import { useState } from "react";
import { Printer, Copy, Check, ShieldAlert, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { getFriendlyErrorMessage } from "@/utils/errorHandler";
import { toast } from "sonner";
import "../recovery-code.css";

type ConfirmCodeProps = {
  code: string;
  isPending: boolean;
  error: Error | null;
  onConfirm: () => void;
  onReplace?: () => void;
  expirationMessage?: string;
  confirmLabel?: string;
};

export function ConfirmCode({
  code,
  isPending,
  error,
  onConfirm,
  onReplace,
  expirationMessage = "Se muestra únicamente ahora. Debes confirmarlo en 10 minutos o expirará.",
  confirmLabel = "Confirmo que guardé el código",
}: ConfirmCodeProps) {
  const [isSaved, setIsSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  // Función para copiar el código al portapapeles y mostrar un mensaje de éxito o error
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast.success("Código copiado al portapapeles");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error("No se pudo copiar el código");
    }
  };

  return (
    <div className="space-y-4">
      <section
        data-documento-recuperacion
        className="space-y-3 rounded-xl border border-primary/20 bg-primary/5 p-4 sm:p-5 relative overflow-hidden"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2 text-primary">
            <ShieldAlert className="w-5 h-5 shrink-0" />
            <h2 className="text-sm font-semibold tracking-wide uppercase">
              Código de recuperación del propietario
            </h2>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-8 gap-1.5 text-xs font-medium bg-background/80 hover:bg-background print:hidden"
            onClick={handleCopy}
            disabled={isPending}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-600">Copiado</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copiar</span>
              </>
            )}
          </Button>
        </div>

        <p className="text-xs text-muted-foreground leading-relaxed">
          Guárdalo en un lugar seguro. Permite recuperar el acceso a tu cuenta y
          se puede utilizar una sola vez.
        </p>

        {/* Bloque del código con mejor contraste */}
        <div className="rounded-lg bg-background border border-border/80 p-3.5 sm:p-4 text-center shadow-xs">
          <p className="break-all font-mono text-lg sm:text-xl font-bold tracking-wider text-foreground select-all">
            {code}
          </p>
        </div>

        <p className="text-[11px] text-muted-foreground/90 text-center font-sans">
          No lo compartas. Si tienes verificación en dos pasos, también
          necesitarás tu segundo factor.
        </p>
      </section>

      {/* Nota de advertencia de tiempo */}
      <div className="flex items-center gap-2 px-1 text-xs text-amber-600 dark:text-amber-400 font-medium">
        <AlertCircle className="w-4 h-4 shrink-0" />
        <span>{expirationMessage}</span>
      </div>

      {/* Botón de impresión secundario */}
      <Button
        type="button"
        variant="outline"
        className="w-full cursor-pointer h-11 text-sm font-medium gap-2"
        onClick={() => window.print()}
        disabled={isPending}
      >
        <Printer className="w-4 h-4" aria-hidden="true" /> Imprimir código de
        respaldo
      </Button>
      {/* Checkbox de confirmación con mejor diseño de tarjeta */}
      <div className="flex w-full items-start gap-3 rounded-lg border border-border/60 bg-muted/30 p-3.5">
        <Checkbox
          id="codigo-guardado"
          checked={isSaved}
          onCheckedChange={(value) => setIsSaved(value === true)}
          disabled={isPending}
          className="mt-0.5 shrink-0" // shrink-0 evita que se aplaste
        />

        {/* Usamos un div en lugar de Label directo o aseguramos el w-full */}
        <div className="flex-1 min-w-0">
          <Label
            htmlFor="codigo-guardado"
            className="block w-full text-xs sm:text-sm font-normal leading-relaxed cursor-pointer select-none text-muted-foreground"
          >
            <span>Ya guardé el código en un lugar seguro y entiendo que </span>
            <strong className="font-semibold text-foreground">
              no podré volver a consultarlo
            </strong>{" "}
            <span>en el sistema.</span>
          </Label>
        </div>
      </div>

      {/* Mensaje de error si existe */}
      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 bg-destructive/10 border border-destructive/20 rounded-md p-3 text-sm text-destructive"
        >
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{getFriendlyErrorMessage(error)}</span>
        </div>
      )}

      {/* Acciones principales */}
      <div className="space-y-2.5 pt-1">
        <Button
          type="button"
          className="w-full cursor-pointer h-11 text-sm font-medium shadow-xs"
          disabled={!isSaved || isPending}
          onClick={onConfirm}
        >
          {isPending ? "Confirmando código…" : confirmLabel}
        </Button>

        {onReplace && (
          <Button
            type="button"
            variant="ghost"
            className="w-full cursor-pointer h-10 text-xs text-muted-foreground hover:text-foreground"
            onClick={onReplace}
            disabled={isPending}
          >
            Necesito generar otro código
          </Button>
        )}
      </div>
    </div>
  );
}
