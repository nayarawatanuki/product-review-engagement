import "server-only";

import { productFeedbacksProcedure } from "@/server/api/routers/product-feedbacks";
import { productsProcedure } from "@/server/api/routers/products";
import { signInProcedure } from "@/server/api/routers/sign-in";
import { signOutProcedure } from "@/server/api/routers/sign-out";
import { signUpProcedure } from "@/server/api/routers/sign-up";
import { createTRPCRouter } from "@/server/api/trpc";

/**
 * Procedure names become URL paths under `/api/v1`, so `"sign-up"` is served
 * at `POST /api/v1/sign-up`, as the spec requires.
 */
export const appRouter = createTRPCRouter({
  "sign-in": signInProcedure,
  "sign-out": signOutProcedure,
  products: productsProcedure,
  "product-feedbacks": productFeedbacksProcedure,
  "sign-up": signUpProcedure,
});

export type AppRouter = typeof appRouter;
