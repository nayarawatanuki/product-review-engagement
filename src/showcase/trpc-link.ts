import { TRPCClientError, type TRPCLink } from "@trpc/client";
import { observable } from "@trpc/server/observable";

import { productFeedbackInputSchema } from "@/lib/validation/product-feedback";
import type { AppRouter } from "@/server/api/root";

import { showcaseProducts } from "./products";
import { addFeedback } from "./store";

/** Answers in the browser the calls that the platform sends to the API. */
export const showcaseLink: TRPCLink<AppRouter> =
  () =>
  ({ op }) =>
    observable((observer) => {
      try {
        const data =
          op.path === "products"
            ? { products: showcaseProducts, nextCursor: null }
            : addFeedback(productFeedbackInputSchema.parse(op.input));
        observer.next({ result: { type: "data", data } });
        observer.complete();
      } catch (error) {
        observer.error(TRPCClientError.from(error as Error));
      }
    });
