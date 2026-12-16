import "server-only";

import { TRPCError } from "@trpc/server";

import { publicProcedure } from "@/server/api/trpc";
import { deleteSession } from "@/server/auth/session";

export const signOutProcedure = publicProcedure.mutation(async () => {
  try {
    await deleteSession();
  } catch (cause) {
    throw new TRPCError({
      code: "INTERNAL_SERVER_ERROR",
      message: "Não foi possível sair. Tente novamente em alguns instantes.",
      cause,
    });
  }
});
