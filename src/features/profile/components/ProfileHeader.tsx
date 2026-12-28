import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { ProfileUser } from "../types";
import { Card } from "@/components/ui/card";
import { getImageUrl } from "@/utils/getImageUrl";

export function ProfileHeader({ profile }: { profile: ProfileUser }) {
  const initials = `${profile.nombres[0] ?? ""}${profile.apellidos[0] ?? ""}`;

  return (
    <Card className="p-4 sm:p-6 flex flex-col sm:flex-row items-center sm:items-start lg:items-center gap-4">
      <Avatar className="size-16 sm:size-14 shrink-0">
        <AvatarImage
          src={getImageUrl(profile.urlAvatar)}
          alt={profile.nombres}
        />
        <AvatarFallback>{initials.toUpperCase()}</AvatarFallback>
      </Avatar>

      <div className="flex-1 text-center sm:text-left space-y-1 w-full">
        <h2 className="text-base md:text-lg text-foreground font-sans">
          {profile.nombres} {profile.apellidos}
        </h2>
        <p className="text-sm text-muted-foreground font-sans">
          {profile.nombreUsuario}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-border w-full sm:w-auto">
        <span className="text-sm font-medium text-muted-foreground font-heading">
          Rol:
        </span>
        <Badge
          variant="secondary"
          className="px-2.5 py-0.5 text-xs font-semibold sm:text-sm font-sans"
        >
          {profile.nombreRol}
        </Badge>
      </div>
    </Card>
  );
}
