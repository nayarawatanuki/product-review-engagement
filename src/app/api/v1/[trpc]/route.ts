import { fetchRequestHandler } from "@trpc/server/adapters/fetch";

import { appRouter } from "@/server/api/root";

const CREATED_PATHS = new Set(["sign-up"]);

function handler(req: Request) {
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

export { handler as POST };
