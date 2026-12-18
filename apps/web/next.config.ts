import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import { sanity } from "next-sanity/live/cache-life";
// Validates public env when `next dev` / `next build` starts (public values are inlined at build).
import "./src/shared/lib/env";
import { securityHeaders } from "./src/shared/lib/security-headers";

export default function nextConfig(phase: string): NextConfig {
  return {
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
    async headers() {
      return [
        {
          source: "/:path*",
          headers: securityHeaders({
            isDevelopment: phase === PHASE_DEVELOPMENT_SERVER,
          }),
        },
      ];
    },
  };
}
