import { z } from "zod";

export const loginSearchParamsSchema = z.object({
  error: z.enum(["auth_failed"]).optional(),
});

export type LoginSearchParams = z.infer<typeof loginSearchParamsSchema>;
