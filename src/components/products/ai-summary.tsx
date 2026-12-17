import { Sparkles } from "lucide-react";

import { isShowcase } from "@/config/site";

/** Says in words that AI wrote it: the icon is only decoration. */
export function AiSummary({
  productId,
  summary,
}: {
  productId: string;
  summary: string;
}) {
  const titleId = `ai-summary-${productId}`;

  return (
    <section
      aria-labelledby={titleId}
      className="mt-12 rounded-2xl border border-primary bg-accent p-5 sm:p-8"
    >
      <h2
        id={titleId}
        className="flex items-center gap-2.5 font-heading text-2xl font-medium tracking-tight"
      >
        <Sparkles aria-hidden="true" className="size-5 shrink-0 text-primary" />
        Resumo das avaliações
      </h2>
      {/* Plain text: React escapes whatever the model writes. */}
      <p className="mt-4 max-w-prose text-base wrap-anywhere">{summary}</p>
      <p className="mt-4 text-sm text-accent-foreground">
        Gerado por IA. Pode conter erros.
        {isShowcase &&
          " Nesta demonstração, ele não muda com novas avaliações."}
      </p>
    </section>
  );
}
