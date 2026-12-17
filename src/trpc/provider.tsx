"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createTRPCClient, httpLink } from "@trpc/client";
import { createTRPCContext } from "@trpc/tanstack-react-query";
import { type ReactNode, useState } from "react";

import { isShowcase } from "@/config/site";
import type { AppRouter } from "@/server/api/root";
import { showcaseLink } from "@/showcase/trpc-link";

export const { TRPCProvider, useTRPC } = createTRPCContext<AppRouter>();

let browserQueryClient: QueryClient | undefined;

// By default, React Query holds requests while offline and sends them later:
// forms would stay busy with no message. Try anyway, so the error is shown.
const createQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: { networkMode: "always" },
      mutations: { networkMode: "always" },
    },
  });

function getQueryClient() {
  // Isolate each server render and keep a single cache in the browser.
  if (typeof window === "undefined") return createQueryClient();
  browserQueryClient ??= createQueryClient();
  return browserQueryClient;
}

export function TRPCReactProvider({ children }: { children: ReactNode }) {
  const queryClient = getQueryClient();
  const [trpcClient] = useState(() =>
    createTRPCClient<AppRouter>({
      // `httpLink` (not batching) keeps one request per call:
      // POST /api/v1/<procedure> with the input as the JSON body.
      links: [isShowcase ? showcaseLink : httpLink({ url: "/api/v1" })],
    }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      <TRPCProvider trpcClient={trpcClient} queryClient={queryClient}>
        {children}
      </TRPCProvider>
    </QueryClientProvider>
  );
}
