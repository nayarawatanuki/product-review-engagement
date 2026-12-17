import type { ReactNode } from "react";

import { BrandPanel } from "@/components/brand/brand-panel";
import { Logo } from "@/components/brand/logo";

const CONTENT_ID = "auth-content";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    // Small viewports stack the panel and the form, one screen each. Pages
    // marked with `data-skip-intro` (results, not forms) show only their content.
    <div className="group/auth grid flex-1 lg:grid-cols-[1.1fr_1fr]">
      <BrandPanel
        contentId={CONTENT_ID}
        className="max-lg:group-has-data-skip-intro/auth:hidden"
      />
      <main
        id={CONTENT_ID}
        // Lets the link of the panel move the focus here, not only the scroll.
        tabIndex={-1}
        className="flex min-h-svh flex-col items-center justify-center px-5 py-10 sm:px-8 lg:min-h-0"
      >
        <div className="w-full max-w-md">
          <Logo className="mb-8 hidden max-lg:group-has-data-skip-intro/auth:inline-flex" />
          {children}
        </div>
      </main>
    </div>
  );
}
