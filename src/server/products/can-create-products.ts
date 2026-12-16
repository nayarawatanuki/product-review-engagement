import "server-only";

import { createHash, timingSafeEqual } from "node:crypto";

import { getServerEnv } from "@/server/env";

const sha256 = (value: string) => createHash("sha256").update(value).digest();

/**
 * Whether a request with this `x-admin-key` may add products. Without a
 * configured key, the endpoint is open in development (for a local n8n, for
 * example) and closed in production.
 */
export function canCreateProducts(adminKey: string | null): boolean {
  const { PRODUCTS_ADMIN_KEY } = getServerEnv();
  if (!PRODUCTS_ADMIN_KEY) return process.env.NODE_ENV !== "production";

  // Constant-time comparison, so response times reveal nothing about the key.
  // Hashing gives both sides the equal length that timingSafeEqual requires.
  return (
    adminKey !== null &&
    timingSafeEqual(sha256(adminKey), sha256(PRODUCTS_ADMIN_KEY))
  );
}
