import { z } from "zod";

import { normalizeText } from "@/lib/utils";
import { hasValidPermissionDependencies } from "./permissionDependencies";

export const roleOptionResponseSchema = z.object({
  id: z.number().int().positive(),
  nombre: z.string(),
});

const roleResponseSchema = roleOptionResponseSchema.extend({
  descripcion: z
    .string()
    .nullish()
    .transform((value) => value ?? undefined),
});

export const roleListItemResponseSchema = roleResponseSchema.extend({
  fechaCreacion: z
    .string()
    .refine((value) => Number.isFinite(Date.parse(value))),
});

export const roleDetailResponseSchema = roleResponseSchema.extend({
  permisos: z.array(z.string().min(1)),
});

// schema para la respuesta de permisos
export const permissionResponseSchema = z.object({
  nombre: z.string(),
  codigo: z.string().min(1),
  descripcion: z
    .string()
    .nullish()
    .transform((value) => value ?? ""),
});

// schema para la creación del rol
export const roleSchema = z.object({
  nombre: z
    .string({ error: "El nombre es obligatorio" })
    .transform(normalizeText)
    .pipe(
      z
        .string()
        .min(2, "El nombre debe tener entre 2 y 100 caracteres")
        .max(100, "El nombre debe tener entre 2 y 100 caracteres"),
    ),
  descripcion: z
    .string()
    .transform(normalizeText)
    .pipe(z.string().max(500, "La descripción no puede superar 500 caracteres"))
    .optional(),
  permisos: z.array(z.string()).refine(
    hasValidPermissionDependencies,
    "Las acciones administrativas requieren el permiso Ver de su módulo.",
  ),
});

export type RoleInput = z.input<typeof roleSchema>;
export type RoleOutput = z.output<typeof roleSchema>;
