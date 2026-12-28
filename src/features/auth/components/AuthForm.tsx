import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AlertCircle, Eye, EyeOff, Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginInput } from "../auth.schema";
import useLogin from "../hooks/useLogin";
import { getFriendlyErrorMessage } from "@/utils/errorHandler";
import { Link } from "react-router-dom";

function AuthForm() {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      nombreUsuario: "",
      contrasena: "",
    },
  });

  // hook login
  const { isPending, mutate, error } = useLogin();

  // handle form submission
  const handleSubmitForm = (data: LoginInput) => {
    mutate(data);
  };

  return (
    <form onSubmit={handleSubmit(handleSubmitForm)} className="space-y-5">
      {/*  username input */}
      <div className="space-y-2">
        <Label htmlFor="username">Nombre de usuario</Label>
        <Input
          id="username"
          type="text"
          {...register("nombreUsuario")}
          placeholder="nombredeusuario"
        />
        {errors.nombreUsuario && (
          <p className="text-xs font-medium text-destructive">
            {errors.nombreUsuario.message}
          </p>
        )}
      </div>
      {/*  password input */}
      <div className="space-y-2">
        <Label htmlFor="password">Contraseña</Label>
        <div className="relative">
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            className="pr-10"
            {...register("contrasena")}
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent text-muted-foreground"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <EyeOff className="size-4" />
            ) : (
              <Eye className="size-4" />
            )}
          </Button>
        </div>
        {errors.contrasena && (
          <p className="text-xs font-medium text-destructive">
            {errors.contrasena.message}
          </p>
        )}
      </div>

      <div className="text-right">
        <Link
          to="/forgot-password"
          className="text-sm text-primary hover:underline"
        >
          ¿Olvidaste tu contraseña?
        </Link>
      </div>

      <Button
        type="submit"
        className="w-full cursor-pointer py-5 text-md flex items-center justify-center gap-2"
        disabled={isPending}
      >
        {isPending ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Iniciando sesión...
          </>
        ) : (
          "Iniciar sesión"
        )}
      </Button>

      {/* Error message */}
      {error && (
        <div className="flex items-center justify-center bg-red-100 p-3 rounded text-sm text-center">
          <AlertCircle className="inline-block size-4 mr-2 text-destructive" />
          <p role="alert" className="text-sm text-destructive">
            {getFriendlyErrorMessage(error)}
          </p>
        </div>
      )}
    </form>
  );
}

export default AuthForm;
