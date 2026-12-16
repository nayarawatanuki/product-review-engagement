import "server-only";

import { TRPCError } from "@trpc/server";

import { productFeedbackInputSchema } from "@/lib/validation/product-feedback";
import { protectedProcedure } from "@/server/api/trpc";
import {
  createProductFeedback,
  ProductNotFoundError,
} from "@/server/feedbacks/create-product-feedback";

export const productFeedbacksProcedure = protectedProcedure
  .input(productFeedbackInputSchema)
  .mutation(async ({ ctx, input }) => {
    try {
      return await createProductFeedback(input, ctx.account.id);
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
