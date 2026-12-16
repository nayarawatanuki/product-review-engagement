import "server-only";

import { z } from "zod";

const serverEnvSchema = z.object({
  SUPABASE_URL: z.url(),
  SUPABASE_SECRET_KEY: z.string().min(1),
  SESSION_SECRET: z.string().min(32),
  // Optional: see .env.example. An empty value counts as not set.
  PRODUCTS_ADMIN_KEY: z
    .string()
    .optional()
    .transform((value) => value || undefined),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

let cachedEnv: ServerEnv | undefined;

/**
 * Reads the server-only variables on first use, so a missing value fails with a
 * clear message instead of an obscure error deep inside a request.
 */
export function getServerEnv(): ServerEnv {
  if (cachedEnv) return cachedEnv;

  const parsed = serverEnvSchema.safeParse(process.env);
  if (!parsed.success) {
    const missing = parsed.error.issues.map((issue) => issue.path.join("."));
    throw new Error(
      `Invalid server environment variables: ${missing.join(", ")}. See .env.example.`,
    );
  }

  cachedEnv = parsed.data;
  return cachedEnv;
}
