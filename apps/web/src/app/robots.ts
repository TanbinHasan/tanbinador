import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/shared/lib/absolute-url";
import { routes } from "@/shared/lib/routes";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: routes.api },
    sitemap: absoluteUrl(routes.sitemap),
  };
}
