// Relative: next.config.ts loads this file, and its config loader cannot resolve the @/ alias.
import { env } from "./env";

type HttpHeader = Readonly<{ key: string; value: string }>;

type SecurityHeadersOptions = Readonly<{ isDevelopment: boolean }>;

const SELF = "'self'";
const UNSAFE_INLINE = "'unsafe-inline'";
const SANITY_CDN = "https://cdn.sanity.io";
// Vercel Analytics and Speed Insights load debug scripts from here in development; deployed, they are same-origin.
const VERCEL_DEBUG_SCRIPTS = "https://va.vercel-scripts.com";
const HSTS_MAX_AGE_SECONDS = 63_072_000;

function contentSecurityPolicy({
  isDevelopment,
}: SecurityHeadersOptions): string {
  const directives: Readonly<Record<string, readonly string[]>> = {
    "default-src": [SELF],
    "script-src": [
      SELF,
      UNSAFE_INLINE,
      ...(isDevelopment ? ["'unsafe-eval'", VERCEL_DEBUG_SCRIPTS] : []),
    ],
    "style-src": [SELF, UNSAFE_INLINE],
    "img-src": [SELF, "data:", SANITY_CDN],
    "media-src": [SELF, "https:"],
    "font-src": [SELF],
    "connect-src": [
      SELF,
      `https://${env.NEXT_PUBLIC_SANITY_PROJECT_ID}.api.sanity.io`,
    ],
    "object-src": ["'none'"],
    "base-uri": [SELF],
    "form-action": [SELF],
    "frame-ancestors": [
      SELF,
      new URL(env.NEXT_PUBLIC_SANITY_STUDIO_URL).origin,
    ],
  };
  return Object.entries(directives)
    .map(([directive, sources]) => [directive, ...sources].join(" "))
    .join("; ");
}

export function securityHeaders(options: SecurityHeadersOptions): HttpHeader[] {
  return [
    { key: "Content-Security-Policy", value: contentSecurityPolicy(options) },
    {
      key: "Strict-Transport-Security",
      value: `max-age=${HSTS_MAX_AGE_SECONDS}; includeSubDomains`,
    },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    {
      key: "Permissions-Policy",
      value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
    },
  ];
}
