import "server-only";

import bcrypt from "bcrypt";

import type { SignInInput } from "@/lib/validation/sign-in";
import { getSupabaseAdmin } from "@/server/supabase";

// Hash of a discarded random value, compared when the e-mail is unknown so the
// response time does not reveal which e-mails have an account. Its cost (12)
// must match BCRYPT_COST in src/server/accounts/create-account.ts.
const DUMMY_PASSWORD_HASH =
  "$2b$12$YNUl0TjsqBH1GNdwitjmRe7GF6AjgKG3BfiU4mLlTaWul3v9sO/06";

/**
 * Returns the account id, or `null` when the e-mail is unknown, the password is
 * wrong or the account is inactive. Callers cannot tell these cases apart.
 */
export async function verifyCredentials({
  email,
  password,
}: SignInInput): Promise<string | null> {
  const { data: account, error } = await getSupabaseAdmin()
    .from("accounts")
    .select("id, password, active")
    .eq("email", email)
    .maybeSingle();

  if (error) throw new Error(`Failed to read account: ${error.message}`);

  const passwordMatches = await bcrypt.compare(
    password,
    account?.password ?? DUMMY_PASSWORD_HASH,
  );

  return account?.active && passwordMatches ? account.id : null;
}
