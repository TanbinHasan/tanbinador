import { z } from "zod";

export function parseEnv<T extends z.ZodObject>(
  schema: T,
  values: Record<keyof z.input<T>, string | undefined>,
): z.output<T> {
  const result = schema.safeParse(values);
  if (!result.success) {
    throw new Error(
      `Invalid environment variables. Copy .env.example to .env.local and fill it in.\n${z.prettifyError(result.error)}`,
    );
  }
  return result.data;
}

// Client-safe values only. Literal `process.env.NEXT_PUBLIC_*` reads: Next.js inlines them at build time.
export const env = parseEnv(
  z.object({
    NEXT_PUBLIC_SANITY_PROJECT_ID: z.string().regex(/^[a-z0-9]+$/),
    NEXT_PUBLIC_SANITY_DATASET: z.enum(["production", "development"]),
    NEXT_PUBLIC_SANITY_STUDIO_URL: z.url(),
    NEXT_PUBLIC_SITE_URL: z.url(),
  }),
  {
    NEXT_PUBLIC_SANITY_PROJECT_ID: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    NEXT_PUBLIC_SANITY_DATASET: process.env.NEXT_PUBLIC_SANITY_DATASET,
    NEXT_PUBLIC_SANITY_STUDIO_URL: process.env.NEXT_PUBLIC_SANITY_STUDIO_URL,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  },
);
