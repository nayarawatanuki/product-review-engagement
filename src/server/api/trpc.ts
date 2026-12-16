import "server-only";

import { initTRPC, TRPCError } from "@trpc/server";
import { ZodError, z } from "zod";

import { getCurrentAccount } from "@/server/auth/current-account";

const t = initTRPC.create({
  errorFormatter({ shape, error }) {
    const fieldErrors: Record<string, string[] | undefined> | null =
      error.code === "BAD_REQUEST" && error.cause instanceof ZodError
        ? z.flattenError(error.cause).fieldErrors
        : null;

    return { ...shape, data: { ...shape.data, fieldErrors } };
  },
});

export const createTRPCRouter = t.router;
export const publicProcedure = t.procedure;

/** Requires a session: `ctx.account` is the signed-in account, else 401. */
export const protectedProcedure = t.procedure.use(async ({ next }) => {
  const account = await getCurrentAccount().catch((cause) => {
    // Wrapped so the database message never reaches the response.
    throw new TRPCError({
      code: "INTERNAL_SERVER_ERROR",
      message:
        "Não foi possível verificar sua conta. Tente novamente em alguns instantes.",
      cause,
    });
  });
  if (!account) {
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "Acesse sua conta para continuar.",
    });
  }

  return next({ ctx: { account } });
});
