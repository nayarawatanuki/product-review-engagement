import { Sparkles, Star } from "lucide-react";

import { siteConfig } from "@/config/site";

import { Logo } from "./logo";

/**
 * Brand showcase for the auth screens (large viewports only). It is
 * complementary content, so it comes after <main> in the DOM and is moved to
 * the left only visually (`lg:order-first`): screen readers reach the form
 * first. The product preview cards are illustrative, so they are hidden from
 * assistive technology.
 */
export function BrandPanel() {
  return (
    <aside
      aria-labelledby="brand-panel-title"
      className="relative m-3 hidden overflow-hidden rounded-[2rem] bg-linear-to-br from-accent via-secondary to-[oklch(0.94_0.04_350)] p-12 lg:order-first lg:flex lg:flex-col"
    >
      <Logo className="relative" />

      <div className="relative mt-auto max-w-md">
        <h2
          id="brand-panel-title"
          className="font-heading text-4xl leading-tight font-medium text-foreground xl:text-5xl"
        >
          Avalie produtos e veja o que a comunidade pensa.
        </h2>
        <p className="mt-4 text-base text-muted-foreground">
          {siteConfig.description}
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
    </aside>
  );
}
