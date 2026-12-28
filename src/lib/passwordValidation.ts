import { z } from "zod";

export const newPasswordSchema = z.string()
  .min(8, "Mínimo 8 caracteres")
  .regex(/[A-Z]/, "Debe incluir una mayúscula")
  .regex(/[a-z]/, "Debe incluir una minúscula")
  .regex(/[0-9]/, "Debe incluir un número")
  .regex(/[@#$%^&+=!._-]/, "Incluye un símbolo permitido: @#$%^&+=!._-")
  .refine((value) => new TextEncoder().encode(value).length <= 72, {
    message: "La contraseña no puede superar 72 bytes UTF-8",
  });
