import "server-only";

import { errors, jwtVerify, SignJWT } from "jose";
import { cookies } from "next/headers";

import { getServerEnv } from "@/server/env";

const SESSION_COOKIE = "session";
const SESSION_ALGORITHM = "HS256";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

const getSigningKey = () =>
  new TextEncoder().encode(getServerEnv().SESSION_SECRET);

/** Starts a session. Only works where cookies can be set (Route Handlers). */
export async function createSession(accountId: string) {
  // The payload is signed, not encrypted, so it carries nothing but the id.
  const token = await new SignJWT()
    .setProtectedHeader({ alg: SESSION_ALGORITHM })
    .setSubject(accountId)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE_SECONDS}s`)
    .sign(getSigningKey());

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    // Safari rejects Secure cookies on http://localhost.
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

/** Account id in the session cookie, or `null` if it is missing or invalid. */
export async function readSessionAccountId(): Promise<string | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const key = getSigningKey();
  try {
    const { payload } = await jwtVerify(token, key, {
      algorithms: [SESSION_ALGORITHM],
      requiredClaims: ["sub", "exp"],
    });
    return payload.sub ?? null;
  } catch (error) {
    // Expired, malformed or tampered: the person is simply signed out.
    if (error instanceof errors.JOSEError) return null;
    throw error;
  }
}
