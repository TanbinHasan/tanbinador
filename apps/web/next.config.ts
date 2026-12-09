import type { NextConfig } from "next";
// Validates public env when `next dev` / `next build` starts (public values are inlined at build).
import "./src/shared/lib/env";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
