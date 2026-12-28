import { CrudDialog } from "@/components/common/CrudDialog";
import type { RoleForForm } from "@/features/roles/types";
import type { CrudDialogMode } from "@/hooks/useCrudDialog";
import { useUserHandler } from "../hooks/useUserHandler";
import type { CreatedUserResponse, UserListItem } from "../types";
import { UserForm } from "./UserForm";

type UserDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: CrudDialogMode;
  user?: UserListItem;
  roles: RoleForForm[];
  currentUserId: string;
  onCreated: (result: CreatedUserResponse) => void;
};

const titles: Record<CrudDialogMode, string> = {
  create: "Crear usuario",
  update: "Editar usuario",
  view: "Detalles del usuario",
  delete: "Eliminar o desactivar usuario",
};
const descriptions: Record<CrudDialogMode, string> = {
  create:
    "Ingresa los datos y asigna un rol. La contraseña temporal se generará al crear la cuenta.",
  update: "Modifica los datos, el rol o el estado del usuario.",
  view: "Información del usuario.",
  delete:
    "Si la cuenta tiene actividad, se desactivará; en caso contrario se eliminará. Esta acción invalidará sus sesiones.",
};

export function UserDialog({
  open,
  onOpenChange,
  mode,
  user,
  roles,
  currentUserId,
  onCreated,
}: UserDialogProps) {
  const { deleteUser, isLoading } = useUserHandler();

  const handleDelete = async (selected: UserListItem) => {
    try {
      await deleteUser(selected.id);
      onOpenChange(false);
    } catch {
      // La notificación de la mutación muestra el error.
    }
  };

  return (
    <CrudDialog
      open={open}
      mode={mode}
      item={user}
      onOpenChange={onOpenChange}
      title={titles[mode]}
      description={descriptions[mode]}
      deleteDescription={descriptions.delete}
      isLoading={isLoading}
      onDelete={handleDelete}
    >
      {mode !== "delete" && (
        <UserForm
          key={`${mode}-${user?.id ?? "new"}`}
          mode={mode}
          initialValues={user}
          roles={roles}
          currentUserId={currentUserId}
          onOpenChange={onOpenChange}
          onCreated={onCreated}
        />
      )}
    </CrudDialog>
  );
}
