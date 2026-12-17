import type { MetadataRoute } from "next";

import { sanityFetch } from "@/sanity/live";
import { navigationQuery } from "@/sanity/queries/navigation";
import { sitemapQuery } from "@/sanity/queries/sitemap";
import { absoluteUrl } from "@/shared/lib/absolute-url";
import { visibleNavItems } from "@/shared/lib/navigation";
import { routes } from "@/shared/lib/routes";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ data: sections }, { data: content }] = await Promise.all([
    sanityFetch({
      query: navigationQuery,
      perspective: "published",
      stega: false,
    }),
    sanityFetch({
      query: sitemapQuery,
      perspective: "published",
      stega: false,
    }),
  ]);
  const pages = [
    routes.home,
    ...visibleNavItems(sections).map(({ href }) => href),
  ];
  return [
    ...pages.map((path) => ({ url: absoluteUrl(path) })),
    ...content.projects.map(({ slug, _updatedAt }) => ({
      url: absoluteUrl(routes.project(slug)),
      lastModified: _updatedAt,
    })),
    ...content.posts.map(({ slug, _updatedAt }) => ({
      url: absoluteUrl(routes.post(slug)),
      lastModified: _updatedAt,
    })),
  ];
}
