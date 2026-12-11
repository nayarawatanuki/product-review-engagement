import { Sparkles, Star } from "lucide-react";

import { siteConfig } from "@/config/site";

import { Logo } from "./logo";

/**
 * Brand showcase for the auth screens (large viewports only). The product
 * preview cards are illustrative, so they are hidden from assistive technology.
 */
export function BrandPanel() {
  return (
    <section
      aria-label={`Sobre a ${siteConfig.name}`}
      className="relative m-3 hidden overflow-hidden rounded-[2rem] bg-linear-to-br from-accent via-secondary to-[oklch(0.94_0.04_350)] p-12 lg:flex lg:flex-col"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-16 size-80 rounded-full bg-white/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-20 size-96 rounded-full bg-white/50 blur-3xl"
      />

      <Logo className="relative" />

      <div className="relative mt-auto max-w-md">
        <p className="font-heading text-4xl leading-tight font-medium text-foreground xl:text-5xl">
          Opiniões sinceras, escolhas mais bonitas.
        </p>
        <p className="mt-4 text-base text-muted-foreground">
          {siteConfig.tagline}
        </p>
      </div>

      <div aria-hidden="true" className="relative mt-10 grid max-w-md gap-3">
        <div className="rounded-2xl bg-white/85 p-4 shadow-[0_12px_40px_-16px_oklch(0.53_0.17_358/0.35)] backdrop-blur">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-foreground">
              Sérum Iluminador
            </p>
            <div className="flex gap-0.5 text-primary">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="size-3.5 fill-current" />
              ))}
            </div>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            “Textura leve e pele radiante já na primeira semana.”
          </p>
        </div>

        <div className="ml-10 flex items-start gap-3 rounded-2xl bg-white/85 p-4 shadow-[0_12px_40px_-16px_oklch(0.53_0.17_358/0.35)] backdrop-blur">
          <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-accent text-primary">
            <Sparkles className="size-4" />
          </span>
          <div>
            <p className="text-sm font-medium text-foreground">
              Resumo das avaliações
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              A maioria elogia a textura e o brilho natural.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
