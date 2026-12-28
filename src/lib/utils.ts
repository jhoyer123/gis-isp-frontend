export { cn } from "cn";

// funcion para nomalizar texto con espacios
export const normalizeText = (value: string) =>
  value.trim().replace(/\s+/g, " ");

// Función para eliminar todos los espacios, tabs y saltos de línea sin excepción
export const removeAllSpaces = (value: string) =>
  value.replace(/\s+/g, "");
