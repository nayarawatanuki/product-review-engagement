import "server-only";

import { Mastra } from "@mastra/core/mastra";

import { summaryAgent } from "@/mastra/agents/summary-agent";

export const mastra = new Mastra({
  agents: { summaryAgent },
  // Its error logs include the request, and so the comments. Callers log the
  // error message instead.
  logger: false,
});
