import "server-only";

import { io } from "next/cache";
import { cache } from "react";

import { readSessionAccountId } from "@/server/auth/session";
import { getSupabaseAdmin } from "@/server/supabase";

/** Account data that is safe to render. Never includes the password hash. */
export type CurrentAccount = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
};

/**
 * Signed-in account, or `null` when there is no valid session or the account
 * was deactivated. Throws if the database fails. `cache` shares the result
 * between the components of a render. It reads cookies, so components must call
 * it inside a `<Suspense>` boundary.
 */
export const getCurrentAccount = cache(
  async (): Promise<CurrentAccount | null> => {
    const accountId = await readSessionAccountId();
    if (!accountId) return null;

    // Prefetches can read the cookie but stop before a query finishes, which
    // supabase-js reports as a database failure. Wait for the real navigation.
    await io();

    const { data, error } = await getSupabaseAdmin()
      .from("accounts")
      .select("id, first_name, last_name, email")
      .eq("id", accountId)
      .eq("active", true)
      .maybeSingle();

    if (error) {
      throw new Error(`Failed to read current account: ${error.message}`);
    }
    if (!data) return null;

    return {
      id: data.id,
      firstName: data.first_name,
      lastName: data.last_name,
      email: data.email,
    };
  },
);
