import "server-only";

import { errors, jwtVerify, SignJWT } from "jose";
import { nanoid } from "nanoid";
import { cookies } from "next/headers";

import { getServerEnv } from "@/server/env";
import { getSupabaseAdmin } from "@/server/supabase";

const SESSION_COOKIE = "session";
const SESSION_ALGORITHM = "HS256";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

const getSigningKey = () =>
  new TextEncoder().encode(getServerEnv().SESSION_SECRET);

/** Starts a session. Only works where cookies can be set (Route Handlers). */
export async function createSession(accountId: string) {
  const id = nanoid();
  const now = new Date();
  const expiresAt = new Date(now.getTime() + SESSION_MAX_AGE_SECONDS * 1000);
  const sessions = getSupabaseAdmin().from("sessions");

  const { error } = await sessions.insert({
    id,
    account_id: accountId,
    expires_at: expiresAt.toISOString(),
  });
  if (error) throw new Error(`Failed to create session: ${error.message}`);

  // Housekeeping only: expired sessions are never accepted, so a failure here
  // must not block the sign-in.
  await sessions
    .delete()
    .eq("account_id", accountId)
    .lt("expires_at", now.toISOString());

  // The payload is signed, not encrypted, so it carries nothing but the id.
  const token = await new SignJWT()
    .setProtectedHeader({ alg: SESSION_ALGORITHM })
    .setJti(id)
    .setExpirationTime(expiresAt)
    .sign(getSigningKey());

  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    // Safari rejects Secure cookies on http://localhost.
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

/** Ends the session on the server, then in the browser. Safe to repeat. */
export async function deleteSession() {
  const id = await readSessionId();
  if (id) {
    const { error } = await getSupabaseAdmin()
      .from("sessions")
      .delete()
      .eq("id", id);
    if (error) throw new Error(`Failed to delete session: ${error.message}`);
  }

  (await cookies()).delete(SESSION_COOKIE);
}

/**
 * Session id in the cookie, or `null` if it is missing or invalid. The session
 * may have been ended: `getCurrentAccount` checks it in the database.
 */
export async function readSessionId(): Promise<string | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const key = getSigningKey();
  try {
    const { payload } = await jwtVerify(token, key, {
      algorithms: [SESSION_ALGORITHM],
      requiredClaims: ["jti", "exp"],
    });
    return payload.jti ?? null;
  } catch (error) {
    // Expired, malformed or tampered: the person is simply signed out.
    if (error instanceof errors.JOSEError) return null;
    throw error;
  }
}
