"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { CircleAlert, CircleCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { CommentField } from "@/components/feedback/comment-field";
import { RatingField } from "@/components/feedback/rating-field";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import {
  type ProductFeedbackFormValues,
  productFeedbackFormSchema,
} from "@/lib/validation/product-feedback";
import { useTRPC } from "@/trpc/provider";

const FALLBACK_ERROR_MESSAGE =
  "Não foi possível enviar a avaliação. Tente novamente em alguns instantes.";

// The AI summary is written after the response, usually within 2 seconds.
const SUMMARY_REFRESH_DELAY = 4_000;

type FeedbackFormProps = { productId: string; aiSummary: string | null };

export function FeedbackForm({ productId, aiSummary }: FeedbackFormProps) {
  const router = useRouter();
  const [previousSummary, setPreviousSummary] = useState(aiSummary);
  const trpc = useTRPC();

  const form = useForm<ProductFeedbackFormValues>({
    resolver: zodResolver(productFeedbackFormSchema),
    defaultValues: { score: undefined, comment: "" },
  });

  const createFeedback = useMutation(
    trpc["product-feedbacks"].mutationOptions({
      onSuccess: () => {
        form.reset();
        // The list is rendered on the server: fetch it again with the new
        // review and average, keeping focus and scroll where they are.
        router.refresh();
      },
    }),
  );

  const { error, isPending, isSuccess, reset: resetStatus } = createFeedback;

  // With Cache Components, Next.js hides the page on navigation instead of
  // unmounting it. Clear the status, so the form does not come back "sending"
  // or with an old result; a comment not sent yet is kept on purpose.
  useLayoutEffect(() => resetStatus, [resetStatus]);

  // Shows the new summary without a reload. A slower one waits for the next visit.
  useEffect(() => {
    if (!isSuccess) return;
    const timer = setTimeout(() => router.refresh(), SUMMARY_REFRESH_DELAY);
    return () => clearTimeout(timer);
  }, [isSuccess, router]);

  function onSubmit(values: ProductFeedbackFormValues) {
    if (isPending) return;
    setPreviousSummary(aiSummary);
    createFeedback.mutate({ ...values, productId });
  }

  return (
    <form
      noValidate
      // An invalid attempt clears the result of the previous one, so a success
      // message never shows next to field errors.
      onSubmit={form.handleSubmit(onSubmit, () => resetStatus())}
    >
      <FieldGroup>
        <p className="text-sm text-muted-foreground">
          Todos os campos são obrigatórios.
        </p>
        <RatingField control={form.control} />
        <CommentField control={form.control} />

        {error && (
          <Alert
            variant="destructive"
            className="*:data-[slot=alert-description]:text-destructive"
          >
            <CircleAlert aria-hidden="true" />
            <AlertTitle>Erro ao enviar a avaliação</AlertTitle>
            <AlertDescription>
              {error.data?.code === "UNAUTHORIZED" ? (
                <SessionExpiredMessage />
              ) : error.data?.code === "NOT_FOUND" ? (
                error.message
              ) : (
                // Network failures carry a technical message in English.
                FALLBACK_ERROR_MESSAGE
              )}
            </AlertDescription>
          </Alert>
        )}

        <Button
          type="submit"
          size="lg"
          className="h-11 w-full rounded-xl px-6 text-base sm:w-fit"
          disabled={isPending}
          focusableWhenDisabled
        >
          {isPending ? "Enviando avaliação…" : "Enviar avaliação"}
        </Button>

        {/* Status message (NBR 17225 5.13.8, WCAG 4.1.3). It stays in
            the accessibility tree while empty: screen readers may miss a
            region that appears together with its content. */}
        <output aria-live="polite" className="text-sm empty:sr-only">
          {isPending && <span className="sr-only">Enviando avaliação…</span>}
          {isSuccess && (
            <span className="flex items-start gap-1.5 font-medium">
              <CircleCheck
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-primary"
              />
              Avaliação enviada com sucesso.
              {aiSummary !== previousSummary &&
                " O resumo das avaliações foi atualizado."}
            </span>
          )}
        </output>
      </FieldGroup>
    </form>
  );
}

/** Opens a new tab so the text typed in this form is not lost. */
function SessionExpiredMessage() {
  return (
    <>
      <span className="block">
        Sua sessão expirou. Acesse a plataforma em uma nova aba, volte a esta
        página e envie a avaliação novamente. O conteúdo preenchido foi mantido.
      </span>
      <a
        href="/auth/sign-in"
        target="_blank"
        rel="noopener"
        className="inline-flex min-h-11 items-center font-medium"
      >
        Acessar a plataforma (abre em nova aba)
      </a>
    </>
  );
}
