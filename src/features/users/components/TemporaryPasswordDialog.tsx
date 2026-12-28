import { Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import type { TemporaryPasswordResponse } from "../types";

type TemporaryPasswordDialogProps = {
  credentials: TemporaryPasswordResponse | null;
  onClose: () => void;
};

export function TemporaryPasswordDialog({
  credentials,
  onClose,
}: TemporaryPasswordDialogProps) {
  if (!credentials) return null;

  const copyPassword = async () => {
    try {
      await navigator.clipboard.writeText(credentials.contrasenaTemporal);
      toast.success("Contraseña copiada", {
        position: "top-right",
        duration: 3000,
      });
    } catch {
      toast.error(
        "No se pudo copiar. Selecciona la contraseña para copiarla manualmente.",
      );
    }
  };

  return (
    <AlertDialog
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <AlertDialogContent className="sm:max-w-md">
        <AlertDialogHeader>
          <AlertDialogTitle className="font-heading">
            Contraseña temporal
          </AlertDialogTitle>
          <AlertDialogDescription className="font-sans text-sm">
            La contraseña temporal solo se muestra una vez. Cópiala y
            entrégasela a la persona antes de cerrar la ventana.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="space-y-3">
          <div>
            <label htmlFor="temporary-username" className="text-sm font-medium">
              Nombre de usuario
            </label>
            <Input
              id="temporary-username"
              value={credentials.nombreUsuario}
              readOnly
              className="mt-1"
            />
          </div>
          <div>
            <label htmlFor="temporary-password" className="text-sm font-medium">
              Contraseña temporal
            </label>
            <div className="mt-1 flex min-w-0 gap-2">
              <Input
                id="temporary-password"
                value={credentials.contrasenaTemporal}
                readOnly
                autoComplete="off"
                className="min-w-0 font-mono"
              />
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => {
                  void copyPassword();
                }}
                aria-label="Copiar contraseña temporal"
              >
                <Copy />
              </Button>
            </div>
          </div>
        </div>
        <Button
          type="button"
          onClick={onClose}
          className="w-full cursor-pointer"
        >
          Ya la guardé
        </Button>
      </AlertDialogContent>
    </AlertDialog>
  );
}
