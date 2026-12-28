import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  personalInfoSchema,
  type PersonalInfoInput,
} from "@/features/profile/profile.schema";
import type { ProfileUser } from "../types";
import { FormTextField } from "@/components/common/FormTextField";
import { useProfileHandler } from "../hooks/useProfileHandler";
import { Card } from "@/components/ui/card";
import { DisplayField } from "@/components/common/DisplayField";

export function PersonalInfoForm({ profile }: { profile: ProfileUser }) {
  // formulario
  const {
    control,
    handleSubmit,
    formState: { isDirty },
    reset,
  } = useForm<PersonalInfoInput>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: {
      telefono: profile.telefono ?? "",
    },
  });

  // hook para manejar las mutaciones del perfil
  const { isLoading, updatePersonProfile } = useProfileHandler();

  useEffect(() => {
    if (isDirty) return;
    reset({
      telefono: profile.telefono ?? "",
    });
  }, [profile.telefono, isDirty, reset]);

  // Manejo de envío del formulario
  const onSubmit = async (data: PersonalInfoInput) => {
    try {
      await updatePersonProfile(data);
      reset(data);
    } catch {
      // El error se muestra mediante la notificación de la mutación.
    }
  };

  return (
    <Card className="p-2.5 lg:p-6">
      <header className="border-b border-border pb-4">
        <h2 className="text-lg font-semibold text-foreground font-heading">
          Datos personales
        </h2>
        <p className="text-sm text-muted-foreground mt-1 font-sans">
          Visualiza tu información de identidad y actualiza tu número de
          teléfono de contacto.
        </p>
      </header>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <DisplayField label="Nombres" value={profile.nombres} />

          <DisplayField label="Apellidos" value={profile.apellidos} />

          <DisplayField
            label="Cédula"
            value={profile.ci ?? "Sin cédula de identidad"}
          />

          <FormTextField
            control={control}
            name="telefono"
            label="Teléfono"
            placeholder="Ingresa tu teléfono"
          />
        </div>

        <div className="flex justify-end">
          <Button
            type="submit"
            disabled={isLoading || !isDirty}
            className="cursor-pointer"
          >
            {isLoading ? "Guardando…" : "Guardar cambios"}
          </Button>
        </div>
      </form>
    </Card>
  );
}
