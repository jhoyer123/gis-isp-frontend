import { useEffect } from "react";
import { toast } from "sonner";
import AuthForm from "@/features/auth/components/AuthForm";
import { REQUIRED_PASSWORD_CHANGE_NOTICE_KEY } from "../initialSetup";

function LoginPage() {

  useEffect(() => {
    const message = sessionStorage.getItem(REQUIRED_PASSWORD_CHANGE_NOTICE_KEY);
    if (!message) return;

    toast.success(message, {
      id: REQUIRED_PASSWORD_CHANGE_NOTICE_KEY,
      duration: 4000,
      position: "top-right",
      onAutoClose: () => {
        sessionStorage.removeItem(REQUIRED_PASSWORD_CHANGE_NOTICE_KEY);
      },
    });
  }, []);

  return (
    <div className="min-h-svh w-full lg:grid lg:grid-cols-[40%_60%]">
      {/* Panel left */}
      <div className="relative hidden overflow-hidden bg-[#0b0820] lg:flex lg:flex-col lg:justify-between p-10 text-white">
        {/* Imagen de fondo: sin opacidad, protagonista */}
        <img
          src="/images/login-bg.webp"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Tinte lila suave sobre toda la imagen */}
        <div className="absolute inset-0 bg-violet-900/20 mix-blend-multiply" />

        {/* Degradado solo arriba (logo) */}
        <div className="absolute inset-x-0 top-0 h-48 bg-linear-to-b from-[#0b0820] via-[#0b0820]/60 to-transparent" />

        {/* Degradado solo abajo (texto + footer) */}
        <div className="absolute inset-x-0 bottom-0 h-72 bg-linear-to-t from-[#0b0820] via-[#0b0820]/80 to-transparent" />

        {/* Brillo lila decorativo */}
        <div className="absolute -top-24 -left-24 size-72 rounded-full bg-violet-500/25 blur-3xl" />

        {/* Logo */}
        <div className="relative z-10 flex flex-col items-center gap-5">
          <img
            src="/images/logo.webp"
            alt=""
            aria-hidden="true"
            className="w-30"
          />
          <div className="flex flex-col items-center gap-5 text-center">
            <h1 className="text-2xl font-semibold font-heading tracking-normal">
              VERANET TELECOMUNICACIONES
            </h1>
            <p className="text-sm text-ring font-sans">
              Gestión de clientes e infraestructura de red FTTH.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-white/50">
          <span className="flex items-center gap-2">
            © 2026 Veranet Telecomunicaciones
          </span>
        </div>
      </div>

      {/* Panel right*/}
      <div className="flex min-h-svh items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          {/* Section heading */}
          <div className="mb-6 flex flex-col items-center gap-2 text-center lg:hidden">
            <img
              src="/images/logo.webp"
              alt="Veranet Telecomunicaciones"
              className="w-16"
            />
            <p className="text-lg font-semibold font-heading tracking-normal">
              VERANET TELECOMUNICACIONES
            </p>
          </div>

          {/* Encabezado del formulario */}
          <div className="mb-6 space-y-5 text-center">
            <h1 className="text-2xl font-semibold font-heading tracking-tight hidden lg:block">
              Bienvenido!
            </h1>
            <p className="text-sm text-muted-foreground">
              Inicia sesión para acceder al sistema.
            </p>
          </div>
          {/* Form */}
          <AuthForm />
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
