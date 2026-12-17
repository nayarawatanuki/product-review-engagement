import "server-only";

import { z } from "zod";

// See .env.example. An empty value counts as not set.
const optionalSecret = z
  .string()
  .optional()
  .transform((value) => value || undefined);

const serverEnvSchema = z.object({
  SUPABASE_URL: z.url(),
  SUPABASE_SECRET_KEY: z.string().min(1),
  SESSION_SECRET: z.string().min(32),
  PRODUCTS_ADMIN_KEY: optionalSecret,
  // Mastra reads this one from the environment by itself.
  GROQ_API_KEY: optionalSecret,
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
