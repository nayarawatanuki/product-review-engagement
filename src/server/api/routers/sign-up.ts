import "server-only";

import { TRPCError } from "@trpc/server";

import { signUpInputSchema } from "@/lib/validation/sign-up";
import {
  createAccount,
  EmailAlreadyInUseError,
} from "@/server/accounts/create-account";
import { publicProcedure } from "@/server/api/trpc";

export const signUpProcedure = publicProcedure
  .input(signUpInputSchema)
  .mutation(async ({ input }) => {
    try {
      return await createAccount(input);
    } catch (error) {
      if (error instanceof EmailAlreadyInUseError) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "Este e-mail já está cadastrado.",
        });
      }

      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message:
          "Não foi possível concluir o cadastro. Tente novamente em alguns instantes.",
        cause: error,
      });
    }
  });
