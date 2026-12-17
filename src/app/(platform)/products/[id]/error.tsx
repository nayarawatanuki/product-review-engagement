"use client";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

/** Replaces Next.js's default error screen, which is in English. */
export default function ProductError({ retry }: { retry: () => void }) {
  return (
    <div className="max-w-md">
      {/* The page metadata may have failed too, leaving the tab untitled. */}
      <title>{`Erro ao carregar o produto | ${siteConfig.name}`}</title>
      <h1 className="font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
        Erro ao carregar o produto
      </h1>
      <p role="alert" className="mt-3 text-base text-muted-foreground">
        Não foi possível carregar as informações do produto. Tente novamente em
        alguns instantes.
      </p>
      <Button
        size="lg"
        className="mt-8 h-11 w-full rounded-xl text-base"
        onClick={() => retry()}
      >
        Tentar novamente
      </Button>
    </div>
  );
}
