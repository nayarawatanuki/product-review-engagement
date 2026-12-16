import "server-only";

import { getSupabaseAdmin } from "@/server/supabase";

/** Real totals of the platform, counted without fetching any row. */
export async function getPlatformStats() {
  const count = (table: string) =>
    getSupabaseAdmin().from(table).select("id", { count: "exact", head: true });

  const [feedbacks, products, accounts] = await Promise.all([
    count("products_feedbacks"),
    count("products"),
    count("accounts").eq("active", true),
  ]);

  const failed = [feedbacks, products, accounts].find(({ error }) => error);
  if (failed) {
    throw new Error(
      `Failed to count records: ${failed.error?.message || failed.statusText}`,
    );
  }

  return {
    feedbacks: feedbacks.count ?? 0,
    products: products.count ?? 0,
    accounts: accounts.count ?? 0,
  };
}
