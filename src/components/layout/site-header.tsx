import Link from "next/link";
import { Suspense } from "react";

import { Logo } from "@/components/brand/logo";
import { isShowcase, siteConfig } from "@/config/site";
import { VisitorStatus } from "@/showcase/visitor-status";

import { AccountStatus, AccountStatusSkeleton } from "./account-status";
import { SiteNav, SiteNavLinks } from "./site-nav";

export function SiteHeader() {
  return (
    <header className="border-b bg-card">
      {/* Wraps on narrow screens: each part goes to its own line if needed. */}
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-3 sm:px-8">
        <Link
          href="/"
          aria-label={`${siteConfig.name}, página inicial`}
          className="inline-flex min-h-11 items-center rounded-2xl"
        >
          <Logo />
        </Link>
        <Suspense fallback={<SiteNavLinks />}>
          <SiteNav />
        </Suspense>
        <Suspense fallback={<AccountStatusSkeleton />}>
          {isShowcase ? <VisitorStatus /> : <AccountStatus />}
        </Suspense>
      </div>
    </header>
  );
}
