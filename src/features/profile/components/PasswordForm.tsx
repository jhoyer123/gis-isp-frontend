import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  changePasswordSchema,
  type ChangePasswordInput,
} from "@/features/profile/profile.schema";
import { useProfileHandler } from "../hooks/useProfileHandler";
import { FormTextField } from "@/components/common/FormTextField";
import { FormPasswordField } from "@/components/common/FormPasswordField";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";

export function PasswordForm() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { isLoading, changePassword } = useProfileHandler();

  // Formulario para cambiar la contraseña
  const { control, handleSubmit, watch, reset } = useForm<ChangePasswordInput>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      contrasenaActual: "",
      nuevaContrasena: "",
      confirmarContrasena: "",
    },
  });

  // El botón se habilita solo si los 3 campos tienen algún valor
  const [contrasenaActual, nuevaContrasena, confirmarContrasena] = watch([
    "contrasenaActual",
    "nuevaContrasena",
    "confirmarContrasena",
  ]);

  const areFieldsFilled =
    Boolean(contrasenaActual?.trim()) &&
    Boolean(nuevaContrasena?.trim()) &&
    Boolean(confirmarContrasena?.trim());

  // Manejo del envío del formulario para cambiar la contraseña
  const onSubmit = async (data: ChangePasswordInput) => {
    try {
      await changePassword(data.contrasenaActual, data.nuevaContrasena);
      reset();
      queryClient.clear();
      navigate("/login", { replace: true });
    } catch {
      // La notificación de la mutación muestra el error.
    }
  };

  return (
    <Card className="p-2.5 lg:p-6">
      <header className="border-b border-border pb-4">
        <h2 className="text-lg font-semibold text-foreground font-heading">
          Contraseña
        </h2>
        <p className="text-sm text-muted-foreground mt-1 font-sans">
          Al actualizar tu contraseña, cerraremos tu sesión y tendrás que
          iniciar sesión de nuevo.
        </p>
      </header>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <FormTextField
          control={control}
          name="contrasenaActual"
          label="Contraseña actual"
          required
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <FormPasswordField
            control={control}
            name="nuevaContrasena"
            label="Nueva contraseña"
            autoComplete="new-password"
            required
          />

          <FormPasswordField
            control={control}
            name="confirmarContrasena"
            label="Confirmar contraseña"
            autoComplete="new-password"
            required
          />
        </div>

        <div className="flex justify-end">
          <Button
            type="submit"
            disabled={!areFieldsFilled || isLoading}
            className="cursor-pointer"
          >
            {isLoading ? "Actualizando…" : "Cambiar contraseña"}
          </Button>
        </div>
      </form>
    </Card>
  );
}
