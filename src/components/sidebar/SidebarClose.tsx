import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSidebar } from "@/components/ui/sidebar";

export function SidebarClose() {
  const { setOpen, isMobile, setOpenMobile } = useSidebar();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => (isMobile ? setOpenMobile(false) : setOpen(false))}
      className="h-8 w-8 text-muted-foreground hover:text-foreground md:hidden"
      aria-label="Cerrar menú"
    >
      <X className="h-4 w-4" />
    </Button>
  );
}