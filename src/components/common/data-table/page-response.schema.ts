import { z } from "zod";

export function pageResponseSchema<T>(itemSchema: z.ZodType<T>) {
  return z.object({
    content: z.array(itemSchema),
    page: z.object({
      size: z.number().int().nonnegative(),
      number: z.number().int().nonnegative(),
      totalElements: z.number().int().nonnegative(),
      totalPages: z.number().int().nonnegative(),
    }),
  });
}
