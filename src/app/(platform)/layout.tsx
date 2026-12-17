import { SiteHeader } from "@/components/layout/site-header";
import { buttonVariants } from "@/components/ui/button";
import { isShowcase } from "@/config/site";
import { cn } from "@/lib/utils";
import { ShowcaseNotice } from "@/showcase/showcase-notice";

const CONTENT_ID = "content";

export default function PlatformLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      {/* First stop of the keyboard, visible only while focused (WCAG 2.4.1). */}
      <a
        href={`#${CONTENT_ID}`}
        className={cn(
          buttonVariants({ size: "lg" }),
          "sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-5 focus:z-50 focus:h-11 focus:rounded-xl focus:px-4 focus:text-base",
        )}
      >
        Pular para o conteúdo
      </a>
      {isShowcase && <ShowcaseNotice />}
      <SiteHeader />
      <main
        id={CONTENT_ID}
        // Lets the link move the focus here, not only the scroll.
        tabIndex={-1}
        className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8"
      >
        {children}
      </main>
    </>
  );
}
