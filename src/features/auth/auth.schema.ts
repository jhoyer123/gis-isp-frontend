import { z } from "zod";
import { newPasswordSchema } from "@/lib/passwordValidation";

export const authenticatedUserSchema = z.object({
  id: z.string().trim().min(1),
  nombreUsuario: z.string(),
  urlAvatar: z.string().nullish(),
  nombres: z.string(),
  apellidos: z.string(),
  rol: z.string(),
  permisos: z.array(z.string()),
  dosFactoresHabilitado: z.boolean(),
  esPropietario: z.boolean(),
  requiereCambioContrasena: z.boolean(),
  codigoRecuperacionActivo: z.boolean(),
});

export const successfulLoginResponseSchema = z.object({
  tipoToken: z.string(),
  expiraEn: z.number(),
  codigoRecuperacion: z.string().min(1).nullable().default(null),
  requiereConfirmacion: z.boolean(),
  requiereDosFactores: z.literal(false).optional(),
});

export const loginResponseSchema = z.union([
  z.object({ requiereDosFactores: z.literal(true) }),
  successfulLoginResponseSchema,
]);

export const initialPasswordSchema = z.object({
  nuevaContrasena: newPasswordSchema,
  confirmarContrasena: z.string().min(1, "Confirma tu contraseña"),
}).refine((value) => value.nuevaContrasena === value.confirmarContrasena, {
  path: ["confirmarContrasena"],
  message: "Las contraseñas no coinciden",
});

export type InitialPasswordInput = z.infer<typeof initialPasswordSchema>;

// Types para e l login
export const loginSchema = z.object({
  nombreUsuario: z
    .string()
    .min(1, { message: "El nombre de usuario es requerido" }),
  contrasena: z.string().min(1, { message: "La contraseña es requerida" }),
});

export type LoginInput = z.infer<typeof loginSchema>;

// Types para el 2FA
export const twoFactorSchema = z.object({
  codigo: z
    .string()
    .trim()
    .min(1, {
      message: "Ingresa tu código de autenticación",
    })
    .max(20, {
      message: "El código no es válido",
    }),
});

export type TwoFactorInput = z.infer<typeof twoFactorSchema>;

// Types para el reseteo de contraseña
export const passwordResetRequestSchema = z.object({
  correo: z
    .string()
    .trim()
    .min(1, "El correo electrónico es obligatorio")
    .email("Ingresa un correo electrónico válido"),
});

export type PasswordResetRequestInput = z.infer<
  typeof passwordResetRequestSchema
>;

export const passwordResetConfirmationSchema = z
  .object({
    nuevaContrasena: z
      .string()
      .min(8, "Mínimo 8 caracteres")
      .regex(/[A-Z]/, "Debe incluir una mayúscula")
      .regex(/[a-z]/, "Debe incluir una minúscula")
      .regex(/[0-9]/, "Debe incluir un número")
      .regex(/[^A-Za-z0-9]/, "Debe incluir un símbolo"),
    confirmarContrasena: z.string().min(1, "Confirma tu contraseña"),
  })
  .refine((data) => data.nuevaContrasena === data.confirmarContrasena, {
    path: ["confirmarContrasena"],
    message: "Las contraseñas no coinciden",
  });

export type PasswordResetConfirmationInput = z.infer<
  typeof passwordResetConfirmationSchema
>;
