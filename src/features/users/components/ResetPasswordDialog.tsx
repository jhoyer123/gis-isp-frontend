import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useUserHandler } from "../hooks/useUserHandler";
import type { TemporaryPasswordResponse, UserListItem } from "../types";

type ResetPasswordDialogProps = {
  user: UserListItem | null;
  onClose: () => void;
  onReset: (credentials: TemporaryPasswordResponse) => void;
};

export function ResetPasswordDialog({
  user,
  onClose,
  onReset,
}: ResetPasswordDialogProps) {
  const { resetPassword, isResetting } = useUserHandler();

  const confirm = async () => {
    if (!user || user.esPropietario) return;
    try {
      const credentials = await resetPassword(user.id);
      onClose();
      onReset(credentials);
    } catch {
      // La notificación muestra el error y el diálogo permanece abierto.
    }
  };

  const isOwner = user?.esPropietario;

  return (
    <AlertDialog
      open={user !== null}
      onOpenChange={(open) => {
        if (!open && !isResetting) onClose();
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="font-heading">
            ¿Restablecer la contraseña?
          </AlertDialogTitle>
          <AlertDialogDescription className="font-sans text-sm">
            {user && (
              <>
                <span className="font-medium text-foreground">
                  {user.nombreUsuario}
                </span>{" "}
                ya no podrá ingresar con su contraseña actual. Se creará una
                contraseña temporal para que pueda volver a entrar.
              </>
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>

        {isOwner && (
          <p className="text-sm text-destructive">
            No puedes cambiar la contraseña del propietario.
          </p>
        )}

        <AlertDialogFooter>
          <AlertDialogCancel disabled={isResetting} className="cursor-pointer">
            Cancelar
          </AlertDialogCancel>
          <AlertDialogAction
            type="button"
            className="cursor-pointer"
            variant="destructive"
            disabled={isResetting || !user || user.esPropietario}
            onClick={() => {
              void confirm();
            }}
          >
            {isResetting ? "Restableciendo..." : "Restablecer contraseña"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
