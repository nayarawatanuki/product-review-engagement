import { ChartColumn, Sparkles, Star, TrendingUp } from "lucide-react";

import { siteConfig } from "@/config/site";

import { Logo } from "./logo";

const highlights = [
  {
    icon: ChartColumn,
    title: "Análise em tempo real",
    description: "Acompanhe as avaliações conforme são publicadas.",
  },
  {
    icon: Sparkles,
    title: "Inteligência artificial",
    description: "Consulte resumos das opiniões da comunidade.",
  },
  {
    icon: TrendingUp,
    title: "Relatórios detalhados",
    description: "Identifique tendências e padrões por produto.",
  },
];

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

      <div className="relative mt-auto pt-10">
        <h2
          id="brand-panel-title"
          className="font-heading text-[2rem] leading-tight font-medium text-balance text-foreground xl:text-[2.5rem]"
        >
          Avalie produtos e veja o&nbsp;que a comunidade pensa.
        </h2>
        <p className="mt-4 max-w-md text-base text-muted-foreground">
          {siteConfig.description}
        </p>
      </div>

      <ul className="relative mt-8 grid gap-x-6 gap-y-4 xl:grid-cols-3">
        {highlights.map(({ icon: Icon, title, description }) => (
          <li key={title} className="flex gap-3 xl:flex-col xl:gap-2">
            <Icon
              aria-hidden="true"
              className="mt-0.5 size-5 shrink-0 text-primary"
            />
            <div>
              <p className="text-sm font-medium text-foreground">{title}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {description}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <div aria-hidden="true" className="relative mt-26 grid max-w-md gap-3">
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
