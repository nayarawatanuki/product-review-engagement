import "server-only";

import { TRPCError } from "@trpc/server";

import { listProductsInputSchema } from "@/lib/validation/product";
import { publicProcedure } from "@/server/api/trpc";
import { listProducts } from "@/server/products/list-products";

export const productsProcedure = publicProcedure
  .input(listProductsInputSchema)
  .query(async ({ input }) => {
    try {
      return await listProducts(input?.cursor);
    } catch (error) {
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message:
          "Não foi possível carregar os produtos. Tente novamente em alguns instantes.",
        cause: error,
      });
    }
  });
