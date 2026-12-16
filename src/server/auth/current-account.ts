import "server-only";

/** Account data that is safe to render. Never includes the password hash. */
export type CurrentAccount = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
};

/**
 * Signed-in account, or `null` when there is no valid session. Placeholder
 * until the sign-in feature lands (plans/sign-in.md): nobody is signed in yet.
 */
export async function getCurrentAccount(): Promise<CurrentAccount | null> {
  return null;
}
