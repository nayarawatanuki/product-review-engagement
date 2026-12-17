import type { Metadata } from "next";
import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { buttonVariants } from "@/components/ui/button";
import { isShowcase } from "@/config/site";
import { cn } from "@/lib/utils";
import { ShowcaseNotice } from "@/showcase/showcase-notice";

export const metadata: Metadata = {
  title: "Página não encontrada",
};

/**
 * Replaces Next.js's default 404, which is in English: the whole page must
 * match the document language, pt-BR (NBR 17225 5.13.3).
 */
export default function NotFound() {
  return (
    <>
      {isShowcase && <ShowcaseNotice />}
      <main className="flex flex-1 flex-col items-center justify-center px-5 py-10 sm:px-8">
        <div className="w-full max-w-md">
          <Logo className="mb-8" />
          <h1 className="font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            Página não encontrada
          </h1>
          <p className="mt-3 text-base text-muted-foreground">
            O endereço acessado não existe ou ainda não está disponível.
          </p>
          <Link
            href="/products"
            className={cn(
              buttonVariants({ size: "lg" }),
              "mt-8 h-11 w-full rounded-xl text-base",
            )}
          >
            Ver produtos
          </Link>
        </div>
      </main>
    </>
  );
}
