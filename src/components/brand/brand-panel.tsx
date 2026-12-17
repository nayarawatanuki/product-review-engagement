import {
  ArrowDown,
  ChartColumn,
  Sparkles,
  Star,
  TrendingUp,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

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
 * Brand showcase for the auth screens: the left column on large viewports and
 * a full first screen on smaller ones, where a link leads to the form below.
 * The DOM order matches the visual order, so reading and focus follow the
 * screen (WCAG 1.3.2 and 2.4.3). The product preview cards are illustrative,
 * so they are hidden from assistive technology.
 */
export function BrandPanel({
  contentId,
  className,
}: {
  contentId: string;
  className?: string;
}) {
  return (
    <aside
      aria-labelledby="brand-panel-title"
      className={cn(
        "relative m-3 flex min-h-[calc(100svh-1.5rem)] flex-col overflow-hidden rounded-[2rem] bg-linear-to-br from-accent via-secondary to-[oklch(0.94_0.04_350)] p-6 sm:p-12 lg:min-h-0",
        className,
      )}
    >
      <Logo className="relative" />

      {/* Keeps the text near the logo on small viewports (four lines at most);
          there, the spare height goes above the cards or the link instead. */}
      <div className="max-h-16 grow lg:max-h-none" />

      <div className="relative pt-8 lg:pt-10">
        <h2
          id="brand-panel-title"
          className="font-heading text-[1.75rem] leading-tight font-medium text-balance text-foreground sm:text-[2rem] xl:text-[2.5rem]"
        >
          Avalie produtos e veja o&nbsp;que a comunidade pensa.
        </h2>
        <p className="mt-4 max-w-md text-base text-muted-foreground">
          {siteConfig.description}
        </p>
      </div>

      <ul
        role="list"
        className="relative mt-6 grid gap-x-6 gap-y-3 pb-8 sm:mt-8 sm:gap-y-4 sm:pb-10 lg:pb-0 xl:grid-cols-3"
      >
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

      {/* Hidden on phones, so the message and the link fit in one screen. */}
      <div
        aria-hidden="true"
        className="relative mt-auto hidden max-w-md gap-3 sm:grid lg:mt-26"
      >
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

      <a
        href={`#${contentId}`}
        className={cn(
          buttonVariants({ size: "lg" }),
          "relative mt-auto h-11 w-full max-w-md rounded-xl text-base sm:mt-10 lg:hidden",
        )}
      >
        Ir para o formulário
        <ArrowDown aria-hidden="true" />
      </a>
    </aside>
  );
}
