import { useEffect, useRef, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { ProfileUser } from "../types";
import { Card } from "@/components/ui/card";
import avatarDefault from "@/assets/avatarDefault.png";
import { optimizeImage } from "@/utils/optimizeImage";
import { useProfileHandler } from "../hooks/useProfileHandler";
import { getImageUrl } from "@/utils/getImageUrl";
import { DisplayField } from "@/components/common/DisplayField";

export function AccountInfoSection({ profile }: { profile: ProfileUser }) {
  const [avatarFile, setAvatarFile] = useState<File | Blob | null>(null);

  const [preview, setPreview] = useState<string | null>(
    profile.urlAvatar ? getImageUrl(profile.urlAvatar) : null,
  );

  const fileInputRef = useRef<HTMLInputElement>(null);

  const { updateAccountInfo, isLoading } = useProfileHandler();

  // Sincronizar el avatar cuando cambie el perfil.
  useEffect(() => {
    if (!avatarFile) {
      setPreview(profile.urlAvatar ? getImageUrl(profile.urlAvatar) : null);
    }
  }, [profile.urlAvatar, avatarFile]);

  // Liberar la URL temporal al cambiarla o desmontar el componente.
  useEffect(() => {
    return () => {
      if (preview?.startsWith("blob:")) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  // Manejar la selección de archivo y optimizar la imagen
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    e.target.value = "";

    try {
      const { file: optimizedFile, previewUrl } = await optimizeImage(file, {
        maxWidth: 300,
        maxHeight: 300,
        square: true,
        quality: 0.85,
        format: "image/webp",
        maxSizeBytes: 300 * 1024,
      });

      setPreview(previewUrl);
      setAvatarFile(optimizedFile);
    } catch (error) {
      console.error(error);
      alert("No se pudo procesar la imagen.");
    }
  };

  // Manejar la selección de archivo y abrir el diálogo de selección
  const handleSelectFile = () => {
    fileInputRef.current?.click();
  };

  // Manejar el guardado del avatar
  const handleSave = async () => {
    if (!avatarFile || isLoading) return;
    try {
      await updateAccountInfo(avatarFile);
      setAvatarFile(null);
    } catch (error) {
      // El error se muestra mediante la notificación de la mutación.
    }
  };

  return (
    <Card className="p-2.5 lg:p-6">
      <header className="border-b border-border pb-4">
        <h2 className="text-lg font-semibold text-foreground font-heading">
          Información de la cuenta
        </h2>
        <p className="text-sm text-muted-foreground mt-1 font-sans">
          Administra tu foto de perfil y consulta tus datos de acceso a la
          plataforma.
        </p>
      </header>

      <div className="grid items-center gap-4 sm:grid-cols-2">
        <div className="flex flex-col items-center gap-4">
          <Avatar className="size-20 shrink-0 sm:size-24">
            {preview && <AvatarImage src={preview} alt={profile.nombres} />}

            <AvatarFallback className="overflow-hidden">
              <img
                src={avatarDefault}
                alt="Avatar por defecto"
                className="h-full w-full object-cover"
              />
            </AvatarFallback>
          </Avatar>

          <div className="flex flex-col items-center gap-2">
            <p className="font-medium font-heading">Foto de perfil</p>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleSelectFile}
              disabled={isLoading}
              className="cursor-pointer"
            >
              Subir imagen
            </Button>
          </div>
        </div>

        <div className="space-y-4 h-full flex flex-col justify-center relative">
          <DisplayField
            label="Nombre de usuario"
            value={profile.nombreUsuario}
          />

          <div className="flex justify-end md:absolute bottom-0 right-0">
            <Button
              type="button"
              onClick={handleSave}
              disabled={!avatarFile || isLoading}
              className="cursor-pointer"
            >
              {isLoading ? "Guardando..." : "Guardar cambios"}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
