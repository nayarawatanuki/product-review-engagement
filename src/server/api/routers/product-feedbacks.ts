import "server-only";

import { TRPCError } from "@trpc/server";
import { after } from "next/server";

import { productFeedbackInputSchema } from "@/lib/validation/product-feedback";
import { protectedProcedure } from "@/server/api/trpc";
import {
  createProductFeedback,
  ProductNotFoundError,
} from "@/server/feedbacks/create-product-feedback";
import { refreshProductSummary } from "@/server/feedbacks/refresh-product-summary";

export const productFeedbacksProcedure = protectedProcedure
  .input(productFeedbackInputSchema)
  .mutation(async ({ ctx, input }) => {
    try {
      const feedback = await createProductFeedback(input, ctx.account.id);

      // Runs once the response is sent: the review never waits for the AI, nor
      // fails with it. The next review of the product tries again.
      after(() =>
        refreshProductSummary(input.productId).catch((error) =>
          console.error("[ai-summary]", error.message),
        ),
      );

      return feedback;
    } catch (error) {
      if (error instanceof ProductNotFoundError) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Este produto não está mais disponível para avaliação.",
        });
      }

      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message:
          "Não foi possível enviar a avaliação. Tente novamente em alguns instantes.",
        cause: error,
      });
    }
  });
