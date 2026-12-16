import "server-only";

import Link from "next/link";
import { unstable_rethrow } from "next/navigation";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getCurrentAccount } from "@/server/auth/current-account";

/**
 * Shown only to people who are signed out. It reads the session, so it must be
 * rendered inside a `<Suspense>` boundary.
 */
export async function CreateAccountLink() {
  try {
    if (await getCurrentAccount()) return null;
  } catch (error) {
    unstable_rethrow(error);
    // The header already reports the failure.
    return null;
  }

  return (
    <Link
      href="/auth/sign-up"
      className={cn(
        buttonVariants({ variant: "outline", size: "lg" }),
        "h-11 rounded-xl px-5 text-base",
      )}
    >
      Criar conta
    </Link>
  );
}
