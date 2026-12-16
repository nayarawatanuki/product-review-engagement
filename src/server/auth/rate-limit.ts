import "server-only";

import { createHmac } from "node:crypto";
import { TRPCError } from "@trpc/server";
import { headers } from "next/headers";

import { getServerEnv } from "@/server/env";
import { getSupabaseAdmin } from "@/server/supabase";

const WINDOW = "15 minutes";

/** What is being limited (it becomes a key) and its attempts per window. */
type RateLimit = { subject: string; max: number };

// Keyed hash: the database never holds the IP address or the e-mail itself.
const toKey = ({ subject }: RateLimit) =>
  createHmac("sha256", getServerEnv().SESSION_SECRET)
    .update(`rate-limit:${subject}`)
    .digest("hex");

/**
 * Network the request came from. Only the last address is trusted: it is the
 * one added by our own proxy (Vercel), the others can be forged.
 */
async function getClientNetwork() {
  const forwardedFor = (await headers()).get("x-forwarded-for") ?? "";
  const ip = (forwardedFor.split(",").at(-1) ?? "")
    .trim()
    .replace(/^::ffff:/i, "");

  // One IPv6 customer owns a whole /64, so its addresses count as one.
  return ip.includes(":")
    ? ip.split("::")[0].split(":").slice(0, 4).join(":")
    : ip;
}

/** Counts an attempt and throws 429 if any of the limits was exceeded. */
async function consumeRateLimits(limits: RateLimit[]) {
  const { data: retryAfter, error } = await getSupabaseAdmin().rpc(
    "consume_rate_limits",
    {
      p_keys: limits.map(toKey),
      p_limits: limits.map(({ max }) => max),
      p_window: WINDOW,
    },
  );
  if (error) throw new Error(`Failed to check rate limit: ${error.message}`);
  if (retryAfter === 0) return;

  const minutes = Math.ceil(retryAfter / 60);
  throw new TRPCError({
    code: "TOO_MANY_REQUESTS",
    message: `Muitas tentativas. Aguarde ${minutes} ${minutes === 1 ? "minuto" : "minutos"} e tente novamente.`,
  });
}

/** Slows down mass sign-ups and the search for registered e-mails. */
export async function limitSignUp() {
  const network = await getClientNetwork();
  await consumeRateLimits([{ subject: `sign-up:${network}`, max: 20 }]);
}

/**
 * Slows down password guessing. Unknown e-mails count too, so being blocked
 * does not reveal which ones have an account. Returns a function that forgives
 * the attempts on the account; call it once the password is right.
 */
export async function limitSignIn(email: string) {
  const network = await getClientNetwork();
  const pair = { subject: `sign-in:${network}:${email}`, max: 5 };
  // Attacks spread over many addresses. Higher, so that a single address
  // cannot lock the owner of the account out.
  const account = { subject: `sign-in:${email}`, max: 20 };

  await consumeRateLimits([
    // One address trying many accounts. Never forgiven, or an attacker could
    // reset it by signing in to an account of their own.
    { subject: `sign-in:${network}`, max: 50 },
    pair,
    account,
  ]);

  return async () => {
    const { error } = await getSupabaseAdmin()
      .from("rate_limits")
      .delete()
      .in("key", [pair, account].map(toKey));
    // The person proved who they are: this must not block the sign-in.
    if (error) console.error("[rate-limit]", error.message);
  };
}
