import { Card, CardContent } from "@/components/ui/card";
import TwoFactorForm from "@/features/auth/components/TwoFactorForm";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

function TwoFactorPage() {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md space-y-4">
        <Button
          variant="ghost"
          nativeButton={false}
          render={<Link to="/login" />}
          className="pl-0 gap-2 text-muted-foreground hover:text-foreground flex items-center font-sans"
        >
          <ArrowLeft className="size-4" />
          Volver al inicio de sesión
        </Button>

        <Card className="w-full">
          <CardContent className="pt-6">
            <TwoFactorForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default TwoFactorPage;
