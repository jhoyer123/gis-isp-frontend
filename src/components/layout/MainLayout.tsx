import { Outlet } from "react-router-dom";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./AppSidebar";

export const MainLayout = () => {
  return (
    <TooltipProvider>
      <SidebarProvider>
        <AppSidebar />

        <main className="flex min-w-0 flex-1 flex-col min-h-svh">
          <div className="w-full border-b border-border bg-background px-1 p-1">
            <SidebarTrigger className="cursor-pointer" />
          </div>

          <div className="min-w-0 min-h-0 flex-1">
            <Outlet />
          </div>
        </main>
      </SidebarProvider>
    </TooltipProvider>
  );
};
