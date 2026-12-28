import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, ShieldOff, Loader2 } from "lucide-react";
import { useProfileHandler } from "../../hooks/useProfileHandler";
import type { Disable2FAInput } from "../../profile.schema";
import { Disable2FAForm } from "./Disable2FAForm";
import { BackupCodesView } from "./BackupCodesView";
import { Enable2FAForm } from "./Enable2FAForm";
import type { SetupResponse } from "../../types";
import { Card } from "@/components/ui/card";
import { cn } from "cn";

type Step = "idle" | "scanning" | "backup-codes" | "disabling";

export function TwoFactorSection({
  twoFactorEnabled,
}: {
  twoFactorEnabled: boolean;
}) {
  const [step, setStep] = useState<Step>("idle");
  const [setup, setSetup] = useState<SetupResponse | null>(null);
  const [backupCodes, setBackupCodes] = useState<string[]>([]);

  const { start, confirm, disable, isLoading } = useProfileHandler();

  // Función para iniciar la activación de la autenticación de dos factores
  const handleEnableStart = async () => {
    try {
      const data = await start();
      if (data) {
        setSetup(data);
        setStep("scanning");
      }
    } catch {
      // La notificación de la mutación muestra el error.
    }
  };

  // Función para confirmar el código de autenticación de dos factores
  const handleConfirmCode = async (code: string) => {
    const response = await confirm(code);
    if (response && response.codigosRespaldo) {
      setBackupCodes(response.codigosRespaldo);
      setStep("backup-codes");
      setSetup(null);
    }
  };

  // Función para desactivar la autenticación de dos factores
  const handleDisable = async (data: Disable2FAInput) => {
    try {
      await disable(data.password, data.codigo);
      setStep("idle");
    } catch {
      // La notificación de la mutación muestra el error.
    }
  };

  return (
    <Card className="p-6 transition-all">
      <header className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            {twoFactorEnabled ? (
              <ShieldCheck className="size-5 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <ShieldOff className="size-5 text-muted-foreground" />
            )}
            <h2 className="text-lg font-semibold text-foreground font-heading">
              Autenticación de dos factores
            </h2>
          </div>
          <p className="text-sm text-muted-foreground mt-1 font-sans">
            Añade una capa de seguridad adicional usando una aplicación de
            autenticación como Google Authenticator o Authy.
          </p>
        </div>
        <div className="pt-2 sm:pt-0">
          <Badge
            variant={twoFactorEnabled ? "default" : "outline"}
            className={cn(
              "font-heading font-semibold",
              twoFactorEnabled
                ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300"
                : "text-muted-foreground",
            )}
          >
            {twoFactorEnabled ? "ACTIVADO" : "DESACTIVADO"}
          </Badge>
        </div>
      </header>

      <div className="mt-1 lg:mt-6 ">
        {step === "idle" && (
          <div className="flex items-center gap-4 justify-between border-t border-border/50 pt-4">
            <span className="text-xs text-muted-foreground">
              {twoFactorEnabled
                ? "Tu cuenta cuenta con verificación en dos pasos."
                : "Recomendado para proteger el acceso a tus datos."}
            </span>

            {twoFactorEnabled ? (
              <Button
                variant="outline"
                onClick={() => setStep("disabling")}
                disabled={isLoading}
                className="cursor-pointer"
              >
                Desactivar 2FA
              </Button>
            ) : (
              <Button
                onClick={handleEnableStart}
                disabled={isLoading}
                className="cursor-pointer"
              >
                {isLoading && (
                  <Loader2 className="mr-2 size-3.5 animate-spin" />
                )}
                Configurar 2FA
              </Button>
            )}
          </div>
        )}

        {step === "scanning" && setup && (
          <div className="border-t border-border/40 pt-4">
            <Enable2FAForm
              setupData={setup}
              onConfirm={handleConfirmCode}
              onCancel={() => {
                setStep("idle");
                setSetup(null);
              }}
              isPending={isLoading}
            />
          </div>
        )}

        {step === "backup-codes" && backupCodes.length > 0 && (
          <div className="border-t border-border/40 pt-4">
            <BackupCodesView
              codigosRespaldo={backupCodes}
              onFinish={() => {
                setStep("idle");
                setBackupCodes([]);
              }}
            />
          </div>
        )}

        {step === "disabling" && (
          <div className="border-t border-border/40 pt-4">
            <Disable2FAForm
              onDisable={handleDisable}
              onCancel={() => setStep("idle")}
              isPending={isLoading}
            />
          </div>
        )}
      </div>
    </Card>
  );
}
