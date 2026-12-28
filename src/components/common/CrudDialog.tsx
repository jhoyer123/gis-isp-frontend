import type { ReactNode } from "react";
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { CrudDialogMode } from "@/hooks/useCrudDialog";

interface CrudDialogProps<T> {
  open: boolean;
  mode: CrudDialogMode | null;
  item: T | undefined;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  deleteDescription?: string;
  isLoading?: boolean;
  onDelete?: (item: T) => void;
  children?: ReactNode;
}

export function CrudDialog<T>({
  open,
  mode,
  item,
  onOpenChange,
  title,
  description,
  deleteDescription = "Esta acción no se puede deshacer.",
  isLoading = false,
  onDelete,
  children,
}: CrudDialogProps<T>) {
  if (mode === "delete") {
    return (
      <AlertDialog open={open} onOpenChange={onOpenChange}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="font-heading">
              {title}
            </AlertDialogTitle>
            <AlertDialogDescription className="font-sans">
              {deleteDescription}
            </AlertDialogDescription>
          </AlertDialogHeader>
          {children}
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isLoading} className="cursor-pointer">
              Cancelar
            </AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              disabled={isLoading || !item}
              onClick={() => item && onDelete?.(item)}
              className="cursor-pointer"
            >
              {isLoading ? "Eliminando..." : "Eliminar"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="md:max-w-xl lg:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-heading">{title}</DialogTitle>
          <DialogDescription className="font-sans">
            {description}
          </DialogDescription>
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
}
