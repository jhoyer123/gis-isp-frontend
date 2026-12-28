import { z } from "zod";
import { normalizeText, removeAllSpaces } from "@/lib/utils";

const nullableText = z.string().nullable().default(null);
const userStatusSchema = z.enum(["ACTIVO", "INACTIVO", "SUSPENDIDO"]);

export const userResponseSchema = z.object({
  id: z.string().trim().min(1),
  nombres: z.string(),
  apellidos: z.string(),
  nombreUsuario: z.string(),
  telefono: nullableText,
  ci: nullableText,
  rolId: z.number().int().positive(),
  nombreRol: z.string(),
  estado: userStatusSchema,
  urlAvatar: nullableText,
  dosFactoresHabilitado: z.boolean(),
  esPropietario: z.boolean(),
});

export const temporaryPasswordResponseSchema = userResponseSchema
  .pick({
    id: true,
    nombreUsuario: true,
  })
  .extend({ contrasenaTemporal: z.string().min(1) });

export const createdUserResponseSchema = temporaryPasswordResponseSchema.extend(
  {
    nombres: z.string(),
    apellidos: z.string(),
    telefono: nullableText,
    ci: nullableText,
  },
);

// schemas para la creación y actualización de usuarios
const personFields = {
  nombres: z
    .string()
    .transform(normalizeText)
    .pipe(
      z
        .string({ message: "El nombre es obligatorio" })
        .min(1, "El nombre es obligatorio")
        .min(2, "El nombre debe tener 2 caracteres o más")
        .max(100, "El nombre debe tener 100 caracteres o menos"),
    ),
  apellidos: z
    .string()
    .transform(normalizeText)
    .pipe(
      z
        .string({ message: "El apellido es obligatorio" })
        .min(1, "El apellido es obligatorio")
        .min(2, "El apellido debe tener 2 caracteres o más")
        .max(100, "El apellido debe tener 100 caracteres o menos"),
    ),
  telefono: z
    .string()
    .transform(removeAllSpaces)
    .pipe(
      z.union([
        z.literal(""),
        z
          .string()
          .regex(/^\+?[0-9()-]{8,8}$/, "El teléfono debe tener 8 dígitos"),
      ]),
    )
    .optional(),
  ci: z
    .string()
    .transform(normalizeText)
    .pipe(z.string().max(20, "La cédula no puede superar los 20 caracteres")),
  rolId: z
    .union([z.string(), z.number()])
    .refine((v) => v !== "", "El rol es obligatorio")
    .transform(Number)
    .pipe(z.number().int().positive("El rol es obligatorio")),
};

export const userSchema = z.object({
  ...personFields,
  estado: userStatusSchema.optional(),
});
export const createUserSchema = userSchema.omit({ estado: true });
export const updateUserSchema = userSchema.extend({
  estado: userStatusSchema,
});

export type UserInput = z.input<typeof userSchema>;
export type UserOutput = z.output<typeof userSchema>;
export type CreateUserOutput = z.output<typeof createUserSchema>;
export type UpdateUserOutput = z.output<typeof updateUserSchema>;
