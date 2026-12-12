import "server-only";

import { initTRPC } from "@trpc/server";
import { ZodError, z } from "zod";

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
