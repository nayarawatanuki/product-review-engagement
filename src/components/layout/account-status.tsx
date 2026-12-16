import "server-only";

import Link from "next/link";
import { unstable_rethrow } from "next/navigation";

import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { getCurrentAccount } from "@/server/auth/current-account";

import { AccountAvatar } from "./account-avatar";
import { SignOutButton } from "./sign-out-button";

/** Reads the session, so it must be rendered inside a `<Suspense>` boundary. */
export async function AccountStatus() {
  let account: Awaited<ReturnType<typeof getCurrentAccount>>;
  try {
    account = await getCurrentAccount();
  } catch (error) {
    unstable_rethrow(error);
    console.error("[account-status]", error);
    // The header must not take the whole page down, nor pretend that the
    // person is signed out.
    return (
      <p className="text-sm text-muted-foreground">
        Não foi possível carregar sua conta. Atualize a página.
      </p>
    );
  }

  if (!account) {
    return (
      <Link
        href="/auth/sign-in"
        className={cn(
          buttonVariants({ size: "lg" }),
          "h-11 rounded-xl px-4 text-sm",
        )}
      >
        Acessar a plataforma
      </Link>
    );
  }

  return (
    <div className="flex min-w-0 flex-wrap items-center gap-3">
      <AccountAvatar accountId={account.id} />
      {/* Long names and e-mails wrap instead of being cut off. */}
      <div className="min-w-0 text-sm wrap-anywhere">
        <p className="font-medium text-foreground">
          <span className="sr-only">Conta conectada: </span>
          {account.firstName} {account.lastName}
        </p>
        <p className="text-muted-foreground">{account.email}</p>
      </div>
      <SignOutButton />
    </div>
  );
}

export function AccountStatusSkeleton() {
  return <Skeleton aria-hidden="true" className="h-11 w-44 rounded-xl" />;
}
