import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/shared/lib/absolute-url";
import { env } from "@/shared/lib/env";
import { routes } from "@/shared/lib/routes";

export default function robots(): MetadataRoute.Robots {
  if (env.NEXT_PUBLIC_SANITY_DATASET !== "production") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: routes.api },
    sitemap: absoluteUrl(routes.sitemap),
  };
}
