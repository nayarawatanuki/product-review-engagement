import "server-only";

import { fetchRequestHandler } from "@trpc/server/adapters/fetch";

import { appRouter } from "@/server/api/root";

const CREATED_PATHS = new Set(["sign-up", "product-feedbacks"]);

/** Serves the procedures of `appRouter`. Shared by the `/api/v1` routes. */
export function handleTRPCRequest(req: Request) {
  // Other sites must not act for the person (CSRF), such as signing them out.
  // Browsers always send this header; other clients, like n8n, do not.
  const site = req.headers.get("sec-fetch-site") ?? "none";
  if (req.method === "POST" && site !== "none" && site !== "same-origin") {
    return Response.json({ message: "Origem não permitida." }, { status: 403 });
  }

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
