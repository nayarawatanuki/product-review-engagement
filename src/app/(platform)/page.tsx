import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { BowIcon } from "@/components/brand/bow-icon";
import { CreateAccountLink } from "@/components/home/create-account-link";
import { PlatformStats } from "@/components/home/platform-stats";
import { RecentProducts } from "@/components/home/recent-products";
import { ProductListSkeleton } from "@/components/products/product-list-skeleton";
import { buttonVariants } from "@/components/ui/button";
import { isShowcase, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { ShowcaseStats } from "@/showcase/showcase-stats";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} | Avaliações de produtos` },
};

const RECENT_PRODUCTS = 3;

const steps = [
  {
    title: "Encontrar um produto",
    description:
      "A lista reúne todos os produtos, do mais recente ao mais antigo.",
  },
  {
    title: "Consultar as avaliações",
    description:
      "Cada produto mostra a nota média e os comentários publicados.",
  },
  {
    title: "Publicar uma avaliação",
    description: `Com ${isShowcase ? "o seu nome" : "uma conta"}, é possível dar uma nota de 1 a 5 e comentar.`,
  },
];

export default function HomePage() {
  return (
    <>
      <section
        aria-labelledby="home-title"
        className="rounded-[2rem] bg-accent px-6 py-8 sm:px-10 sm:py-12"
      >
        <div className="flex items-center justify-between gap-12">
          <div className="max-w-xl">
            <h1
              id="home-title"
              className="font-heading text-4xl leading-tight font-medium tracking-tight text-balance text-foreground sm:text-5xl sm:leading-tight"
            >
              Um laço entre quem já usou e quem vai escolher.
            </h1>
            <p className="mt-5 max-w-md text-lg text-accent-foreground">
              Consulte avaliações de produtos feitas por outras pessoas e
              publique a sua.
            </p>
          </div>
          <BowIcon
            strokeWidth={0.8}
            className="-my-12 hidden size-80 shrink-0 text-primary opacity-30 lg:block"
          />
        </div>

        {/* The minimum height reserves the space while the numbers load. */}
        <div className="mt-8 min-h-16">
          <Suspense>
            {isShowcase ? <ShowcaseStats /> : <PlatformStats />}
          </Suspense>
        </div>
        {/* On phones, the buttons take the whole line instead. */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Link
            href="/products"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-11 rounded-xl px-5 text-base",
            )}
          >
            Ver produtos
          </Link>
          {!isShowcase && (
            <Suspense>
              <CreateAccountLink />
            </Suspense>
          )}
        </div>
      </section>

      <section aria-labelledby="steps-title" className="mt-16">
        <SectionTitle id="steps-title">Como funciona</SectionTitle>
        <ol role="list" className="mt-6 grid gap-x-6 gap-y-8 md:grid-cols-3">
          {steps.map(({ title, description }, index) => (
            <li key={title} className="flex gap-4">
              <span
                aria-hidden="true"
                className="font-heading text-4xl leading-none text-primary"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="text-base font-medium text-foreground">
                  {title}
                </h3>
                <p className="mt-1 text-base text-muted-foreground">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="recent-title" className="mt-16">
        <SectionTitle id="recent-title">Produtos recentes</SectionTitle>
        <div className="mt-6">
          <Suspense fallback={<ProductListSkeleton count={RECENT_PRODUCTS} />}>
            <RecentProducts count={RECENT_PRODUCTS} />
          </Suspense>
        </div>
      </section>
    </>
  );
}

function SectionTitle({ id, children }: { id: string; children: string }) {
  return (
    <h2
      id={id}
      className="font-heading text-2xl font-medium tracking-tight text-foreground sm:text-3xl"
    >
      {children}
    </h2>
  );
}
