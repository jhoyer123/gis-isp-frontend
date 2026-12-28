import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { KeyRound } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ConfirmCode } from "./ConfirmCode";
import { GenerateCodeForm } from "./GenerateCodeForm";
import { confirmRecoveryCode } from "../recovery.service";

export function RecoveryCodeSection({
  twoFactorEnabled,
}: {
  twoFactorEnabled: boolean;
}) {
  const [isRenewing, setIsRenewing] = useState(false);
  const [code, setCode] = useState<string | null>(null);
  const confirmation = useMutation({
    mutationFn: confirmRecoveryCode,
    gcTime: 0,
    retry: false,
    networkMode: "always",
  });

  const closeRenewal = () => {
    confirmation.reset();
    setCode(null);
    setIsRenewing(false);
  };

  return (
    <Card className="p-3 lg:p-6">
      <header className="space-y-1">
        <div className="flex items-center gap-2">
          <KeyRound
            className="size-5 shrink-0 text-primary"
            aria-hidden="true"
          />
          <h2 className="text-lg font-semibold font-heading">
            Código de recuperación de cuenta
          </h2>
        </div>
        <p className="text-sm text-muted-foreground font-sans">
          Tu código actual está activo y seguirá funcionando hasta que confirmes
          el nuevo.
        </p>
      </header>

      <div className="mt-1 lg:mt-6">
        {!isRenewing ? (
          <div className="flex flex-col gap-3 border-t border-border/50 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs text-muted-foreground">
              Puedes renovarlo si lo perdiste o necesitas reemplazarlo.
            </span>
            <Button
              type="button"
              className="w-full cursor-pointer sm:w-auto"
              onClick={() => setIsRenewing(true)}
            >
              Renovar código de recuperación
            </Button>
          </div>
        ) : code ? (
          <div className="w-full space-y-3">
            <ConfirmCode
              key={code}
              code={code}
              isPending={confirmation.isPending}
              error={confirmation.error}
              confirmLabel="Confirmar nuevo código"
              onConfirm={() =>
                confirmation.mutate(code, {
                  onSuccess: () => {
                    closeRenewal();
                    toast.success(
                      "Código de recuperación renovado correctamente.",
                    );
                  },
                })
              }
              onReplace={() => {
                confirmation.reset();
                setCode(null);
              }}
            />
            <Button
              type="button"
              variant="outline"
              className="w-full cursor-pointer"
              onClick={closeRenewal}
              disabled={confirmation.isPending}
            >
              Cancelar
            </Button>
          </div>
        ) : (
          <div className="w-full">
            <GenerateCodeForm
              twoFactorEnabled={twoFactorEnabled}
              onGenerated={setCode}
              onCancel={closeRenewal}
            />
          </div>
        )}
      </div>
    </Card>
  );
}
