import { z } from "zod";

export function parseApiResponse<T>(
  schema: z.ZodType<T>,
  data: unknown,
  message = "El servidor devolvió una respuesta inválida. Inténtalo de nuevo.",
): T {
  const result = schema.safeParse(data);
  if (!result.success) throw new Error(message);
  return result.data;
}
