import { Sparkles } from "lucide-react";

/** Says in words that AI wrote it: the icon is only decoration. */
export function AiSummary({ summary }: { summary: string }) {
  return (
    <section
      aria-labelledby="ai-summary-title"
      className="mt-12 rounded-2xl border border-primary bg-accent p-5 sm:p-8"
    >
      <h2
        id="ai-summary-title"
        className="flex items-center gap-2.5 font-heading text-2xl font-medium tracking-tight"
      >
        <Sparkles aria-hidden="true" className="size-5 shrink-0 text-primary" />
        Resumo das avaliações
      </h2>
      {/* Plain text: React escapes whatever the model writes. */}
      <p className="mt-4 max-w-prose text-base wrap-anywhere">{summary}</p>
      <p className="mt-4 text-sm text-accent-foreground">
        Gerado por IA. Pode conter erros.
      </p>
    </section>
  );
}
