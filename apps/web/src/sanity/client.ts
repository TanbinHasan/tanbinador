import { createClient } from "next-sanity";

import { env } from "@/shared/lib/env";
import { serverEnv } from "@/shared/lib/env.server";

// Both datasets are private, so even published reads need the Viewer token.
export const client = createClient({
  projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2026-12-10",
  useCdn: true,
  perspective: "published",
  token: serverEnv.SANITY_API_READ_TOKEN,
  stega: { studioUrl: env.NEXT_PUBLIC_SANITY_STUDIO_URL },
});
