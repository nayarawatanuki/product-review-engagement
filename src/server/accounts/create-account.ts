import "server-only";

import bcrypt from "bcrypt";
import { nanoid } from "nanoid";

import type { SignUpInput } from "@/lib/validation/sign-up";
import { getSupabaseAdmin } from "@/server/supabase";

// Cost 12 ≈ 2^12 bcrypt rounds: slow enough to resist brute force, still fast
// for a single sign-up (OWASP recommends 10 or more).
const BCRYPT_COST = 12;
const UNIQUE_VIOLATION = "23505";

export class EmailAlreadyInUseError extends Error {
  constructor() {
    super("Email already in use");
    this.name = "EmailAlreadyInUseError";
  }
}

export async function createAccount(input: SignUpInput) {
  // bcrypt generates a random salt and embeds it in the hash, so no separate
  // salt column is needed: bcrypt.compare reads it back from the hash.
  const passwordHash = await bcrypt.hash(input.password, BCRYPT_COST);

  const id = nanoid();
  const { error } = await getSupabaseAdmin().from("accounts").insert({
    id,
    first_name: input.firstName,
    last_name: input.lastName,
    email: input.email,
    password: passwordHash,
  });

  if (error?.code === UNIQUE_VIOLATION) throw new EmailAlreadyInUseError();
  if (error) throw new Error(`Failed to create account: ${error.message}`);

  return { id };
}
