import "server-only";

import { TRPCError } from "@trpc/server";

import { signInInputSchema } from "@/lib/validation/sign-in";
import { publicProcedure } from "@/server/api/trpc";
import { limitSignIn } from "@/server/auth/rate-limit";
import { createSession } from "@/server/auth/session";
import { verifyCredentials } from "@/server/auth/verify-credentials";

export const signInProcedure = publicProcedure
  .input(signInInputSchema)
  .mutation(async ({ input }) => {
    try {
      const forgiveAttempts = await limitSignIn(input.email);
      const accountId = await verifyCredentials(input);
      if (!accountId) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "E-mail ou senha inválidos.",
        });
      }

      await forgiveAttempts();
      await createSession(accountId);
      return { id: accountId };
    } catch (error) {
      if (error instanceof TRPCError) throw error;

      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message:
          "Não foi possível acessar a plataforma. Tente novamente em alguns instantes.",
        cause: error,
      });
    }
  });
