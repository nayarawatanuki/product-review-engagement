import { z } from "zod";

export const MIN_SCORE = 1;
export const MAX_SCORE = 5;
export const COMMENT_MAX_LENGTH = 1000;

const SCORE_MESSAGE = `Selecione uma nota de ${MIN_SCORE} a ${MAX_SCORE}.`;

/** What the person fills in. */
export const productFeedbackFormSchema = z.object({
  score: z
    .number(SCORE_MESSAGE)
    .int(SCORE_MESSAGE)
    .min(MIN_SCORE, SCORE_MESSAGE)
    .max(MAX_SCORE, SCORE_MESSAGE),
  comment: z
    .string()
    .trim()
    .min(1, "Informe seu comentário.")
    .max(
      COMMENT_MAX_LENGTH,
      `O comentário deve ter no máximo ${COMMENT_MAX_LENGTH.toLocaleString("pt-BR")} caracteres.`,
    ),
});

/**
 * Payload accepted by the feedback API. The author is not part of it: it
 * always comes from the session.
 */
export const productFeedbackInputSchema = productFeedbackFormSchema.extend({
  productId: z.string().min(1),
});

export type ProductFeedbackFormValues = z.input<
  typeof productFeedbackFormSchema
>;
export type ProductFeedbackInput = z.output<typeof productFeedbackInputSchema>;
