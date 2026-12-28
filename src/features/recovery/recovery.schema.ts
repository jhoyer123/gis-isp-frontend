import { z } from "zod";
import { initialPasswordSchema } from "@/features/auth/auth.schema";

export const codeGenerationSchema = z.object({
  contrasena: z.string().min(1, "Ingresa tu contraseña actual"),
  segundoFactor: z.string().trim().max(100, "El segundo factor es demasiado largo").optional(),
});

export const verifyRecoverySchema = z.object({
  nombreUsuario: z.string().trim().min(1, "Ingresa tu nombre de usuario").max(100),
  codigo: z.string().trim().min(1, "Ingresa tu código de recuperación").max(100),
  segundoFactor: z.string().trim().max(100).optional(),
});

export const resetRecoverySchema = initialPasswordSchema;

export const recoveryCodeResponseSchema = z.object({
  codigo: z.string().trim().min(1),
  tokenConfirmacion: z.string().nullable().default(null),
});

export const recoverySessionSchema = z.object({
  token: z.string().trim().min(1),
  expiraEn: z.number().int().positive(),
});

export const resetRecoveryResponseSchema = z.object({
  codigo: z.string().trim().min(1),
  tokenConfirmacion: z.string().trim().min(1),
});
