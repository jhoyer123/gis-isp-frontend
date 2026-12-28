import { z } from "zod";
import { newPasswordSchema } from "@/lib/passwordValidation";
import { removeAllSpaces } from "@/lib/utils";

export const twoFactorSetupResponseSchema = z.object({
  claveSecreta: z.string().min(1),
  uriOtpAuth: z.string().min(1),
});

export const backupCodesResponseSchema = z.object({
  codigosRespaldo: z.array(z.string().min(1)).min(1),
});

// Personal information
export const personalInfoSchema = z.object({
  telefono: z
  .string()
  .transform(removeAllSpaces)
  .pipe(
    z.union([
      z.literal(""),
      z.string().regex(/^\+?[0-9()-]{8,8}$/, "El teléfono debe tener 8 dígitos"),
    ]),
  )
  .optional(),
});

export type PersonalInfoInput = z.infer<typeof personalInfoSchema>;

// Change email
export const changeEmailSchema = z
  .object({
    newEmail: z.string().email("Correo inválido").max(255),
    confirmEmail: z.string().email("Correo inválido").max(255),
    currentPassword: z.string().min(1, "Ingresa tu contraseña actual"),
  })
  .refine((d) => d.newEmail === d.confirmEmail, {
    path: ["confirmEmail"],
    message: "Los correos no coinciden",
  });

export type ChangeEmailInput = z.infer<typeof changeEmailSchema>;

// Change password
export const changePasswordSchema = z
  .object({
    contrasenaActual: z.string().min(1, "Ingresa tu contraseña actual"),
    nuevaContrasena: newPasswordSchema,
    confirmarContrasena: z.string().min(1, "Confirma tu contraseña"),
  })
  .refine((d) => d.nuevaContrasena === d.confirmarContrasena, {
    path: ["confirmarContrasena"],
    message: "Las contraseñas no coinciden",
  })
  .refine((d) => d.contrasenaActual !== d.nuevaContrasena, {
    path: ["nuevaContrasena"],
    message: "La nueva contraseña debe ser distinta a la actual",
  });

export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;

// 2FA - Habilitar
export const twoFactorSchema = z.object({
  codigo: z
    .string()
    .length(6, "El código debe tener 6 dígitos")
    .regex(/^\d+$/, "Solo números"),
});
export type TwoFactorInput = z.infer<typeof twoFactorSchema>;

// 2FA - Deshabilitar (Requiere contraseña según tu backend)
export const disable2FASchema = z.object({
  password: z.string().min(1, "Ingresa tu contraseña para confirmar"),
  codigo: z
    .string()
    .length(6, "El código debe tener 6 dígitos")
    .regex(/^\d+$/, "Solo números"),
});
export type Disable2FAInput = z.infer<typeof disable2FASchema>;

