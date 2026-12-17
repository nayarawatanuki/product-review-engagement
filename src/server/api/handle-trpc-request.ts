import "server-only";

import { fetchRequestHandler } from "@trpc/server/adapters/fetch";

import { rejectCrossSite } from "@/server/api/reject-cross-site";
import { appRouter } from "@/server/api/root";

const CREATED_PATHS = new Set(["sign-up", "product-feedbacks"]);

/** Serves the procedures of `appRouter`. Shared by the `/api/v1` routes. */
export function handleTRPCRequest(req: Request) {
  // Reading is public, so only requests that change something are checked.
  const rejection = req.method === "POST" && rejectCrossSite(req);
  if (rejection) return rejection;

  return fetchRequestHandler({
    endpoint: "/api/v1",
    req,
    router: appRouter,
    createContext: () => ({}),
    responseMeta({ type, errors, paths }) {
      const createdResource =
        type === "mutation" &&
        errors.length === 0 &&
        paths?.length === 1 &&
        CREATED_PATHS.has(paths[0]);

      return createdResource ? { status: 201 } : {};
    },
    onError({ error, path }) {
      if (error.code === "INTERNAL_SERVER_ERROR") {
        console.error(`[api/v1/${path}]`, error.cause ?? error);
      }
    },
  });
}
