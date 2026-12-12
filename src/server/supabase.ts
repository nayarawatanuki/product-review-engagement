import "server-only";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

import { getServerEnv } from "@/server/env";

let adminClient: SupabaseClient | undefined;

/**
 * Supabase client authenticated with the secret key. It bypasses Row Level
 * Security, so it must only ever run on the server (enforced by `server-only`).
 */
export function getSupabaseAdmin(): SupabaseClient {
  if (adminClient) return adminClient;

  const { SUPABASE_URL, SUPABASE_SECRET_KEY } = getServerEnv();
  adminClient = createClient(SUPABASE_URL, SUPABASE_SECRET_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  return adminClient;
}
