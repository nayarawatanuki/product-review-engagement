import "server-only";

import { connection } from "next/server";

import { StatsList } from "@/components/home/stats-list";
import { getPlatformStats } from "@/server/stats/get-platform-stats";

/**
 * Real numbers, never illustrative ones. Fetches on each visit, so it must be rendered inside a `<Suspense>`.
 */
export async function PlatformStats() {
  // Never during the build (CI has no database).
  await connection();

  const stats = await getPlatformStats().catch((error) => {
    console.error("[home]", error);
    return undefined;
  });
  // The page works without the numbers, so a failure is only logged.
  return stats && <StatsList stats={stats} />;
}
