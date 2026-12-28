import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { NavUser } from "@/components/sidebar/NavUser";
import { useCurrentUser } from "@/features/auth/hooks/useCurrentUser";
import HeaderSidebar from "../sidebar/HeaderSidebar";

import { ShieldCheck, LayoutDashboard, Map, Users } from "lucide-react";
import { NavButton } from "../sidebar/NavButton";

const navMain = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Usuarios",
    url: "/users",
    icon: Users,
    permission: "USUARIO_VER",
  },
  {
    title: "Mapa",
    url: "/map",
    icon: Map,
  },
  {
    title: "Roles",
    url: "/roles",
    icon: ShieldCheck,
    permission: "ROL_VER",
  },
];

export function AppSidebar() {
  // hook get user cache
  const { data: user, isError, isLoading } = useCurrentUser();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError || !user) {
    return <div>Error loading user data</div>;
  }

  return (
    <Sidebar>
      <SidebarHeader>
        <HeaderSidebar />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup />
        <NavButton
          items={navMain.filter(
            ({ permission }) => !permission || user.permisos.includes(permission),
          )}
        />
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={user} />
      </SidebarFooter>
    </Sidebar>
  );
}
