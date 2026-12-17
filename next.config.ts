import type { NextConfig } from "next";

import { isShowcase } from "./src/config/site";

const nextConfig: NextConfig = {
  devIndicators: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  ...(isShowcase
    ? {
        // GitHub Pages only serves files: no server, so no API either, whose
        // routes are the only `.ts` files that Next.js looks for.
        output: "export",
        basePath: "/product-review-engagement",
        trailingSlash: true,
        pageExtensions: ["showcase.tsx", "tsx"],
        // `tsc` covers both sites. This check would also read the types that
        // `next dev` generates for the platform, and fail on its routes.
        typescript: { ignoreBuildErrors: true },
      }
    : {
        cacheComponents: true,
        partialPrefetching: true,
        pageExtensions: ["platform.tsx", "tsx", "ts"],
      }),
};

export default nextConfig;
