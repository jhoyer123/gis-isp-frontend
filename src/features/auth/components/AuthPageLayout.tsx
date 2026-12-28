import type { ReactNode } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

type AuthPageLayoutProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export function AuthPageLayout({
  title,
  description,
  children,
}: AuthPageLayoutProps) {
  return (
    <main className="flex min-h-svh items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-4 text-center">
          {/* Section heading */}
          <div className="mb-6 flex flex-col items-center gap-2 text-center">
            <img
              src="/images/logo.webp"
              alt="Veranet Telecomunicaciones"
              className="w-16"
            />
            <p className="text-xl font-semibold font-heading tracking-normal">
              VERANET TELECOMUNICACIONES
            </p>
          </div>
          <div className="space-y-1">
            <h1 className="text-lg font-semibold font-heading">{title}</h1>
            <p className="text-sm text-muted-foreground font-sans text-center">
              {description}
            </p>
          </div>
        </CardHeader>
        <CardContent>{children}</CardContent>
      </Card>
    </main>
  );
}
