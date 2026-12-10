import type { NextConfig } from "next";
import { sanity } from "next-sanity/live/cache-life";
// Validates public env when `next dev` / `next build` starts (public values are inlined at build).
import "./src/shared/lib/env";

const nextConfig: NextConfig = {
  cacheComponents: true,
  cacheLife: { default: sanity },
  partialPrefetching: true,
  // Dev logs Server Function arguments, which would print contact messages and emails.
  logging: { serverFunctions: false },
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
