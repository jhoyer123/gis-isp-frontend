import { AccountInfoSection } from "@/features/profile/components/AccountInfoSection";
import { PasswordForm } from "@/features/profile/components/PasswordForm";
import { PersonalInfoForm } from "@/features/profile/components/PersonalInfoForm";
import { ProfileHeader } from "@/features/profile/components/ProfileHeader";
import { TwoFactorSection } from "@/features/profile/components/2FA/TwoFactorSection";
import { useProfile } from "@/features/profile/hooks/useProfile";
import { QueryError, QueryLoading } from "@/components/common/QueryState";
import { useCurrentUser } from "@/features/auth/hooks/useCurrentUser";
import { RecoveryCodeSection } from "@/features/recovery/components/RecoveryCodeSection";

function ProfilePage() {
  const { data: currentUser } = useCurrentUser();
  // obtener los datos del perfil del usuario
  const {
    data: profile,
    isPending,
    isError,
    isFetching,
    isPaused,
    error,
    refetch,
  } = useProfile();

  // Manejo de estado error
  if (isError) {
    return (
      <QueryError
        message="Error al cargar el perfil."
        error={error}
        isRetrying={isFetching}
        onRetry={() => void refetch()}
      />
    );
  }

  // Manejo de estado de cargando
  if (isPending) {
    return (
      <QueryLoading
        message={
          isPaused
            ? "Esperando conexión..."
            : "Cargando información del perfil..."
        }
      />
    );
  }

  // Perfil cargado correctamente
  return (
    <section className="mx-auto w-full space-y-3.5 p-2 lg:p-3">
      <div className="flex flex-col gap-1 border-b border-border pb-5">
        <h2 className="text-xl font-bold tracking-tight font-heading text-foreground">
          Perfil de Usuario
        </h2>
        <p className="text-sm text-muted-foreground font-sans">
          Administra la información de tu cuenta, datos personales y opciones de
          seguridad.
        </p>
      </div>

      <ProfileHeader profile={profile} />
      <PersonalInfoForm profile={profile} />
      <AccountInfoSection profile={profile} />
      <PasswordForm />
      <TwoFactorSection twoFactorEnabled={profile.dosFactoresHabilitado} />
      {currentUser?.esPropietario && currentUser.codigoRecuperacionActivo && (
        <RecoveryCodeSection
          key={currentUser.id}
          twoFactorEnabled={currentUser.dosFactoresHabilitado}
        />
      )}
    </section>
  );
}

export default ProfilePage;
