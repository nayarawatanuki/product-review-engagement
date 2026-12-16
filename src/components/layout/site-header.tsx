import Link from "next/link";
import { Suspense } from "react";

import { Logo } from "@/components/brand/logo";
import { siteConfig } from "@/config/site";

import { AccountStatus, AccountStatusSkeleton } from "./account-status";

export function SiteHeader() {
  return (
    <header className="border-b bg-card">
      {/* Wraps on narrow screens: the account goes to its own line. */}
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-3 sm:px-8">
        <Link
          href="/"
          aria-label={`${siteConfig.name}, página inicial`}
          className="inline-flex min-h-11 items-center rounded-2xl"
        >
          <Logo />
        </Link>
        <Suspense fallback={<AccountStatusSkeleton />}>
          <AccountStatus />
        </Suspense>
      </div>
    </header>
  );
}
