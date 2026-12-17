import { assertPublished } from "@/sanity/assert-published";
import { sanityFetch } from "@/sanity/live";
import { postsQuery } from "@/sanity/queries/posts";
import { siteMetadataQuery } from "@/sanity/queries/site";
import type { PostsQueryResult } from "@/sanity/types";
import { absoluteUrl } from "@/shared/lib/absolute-url";
import { siteDescription, titleWithName } from "@/shared/lib/metadata";
import { routes } from "@/shared/lib/routes";

const FEED_POSTS_LIMIT = 20;

type FeedPost = PostsQueryResult[number];

function escapeXml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function feedItem({ title, slug, excerpt, publishedAt }: FeedPost): string {
  const url = escapeXml(absoluteUrl(routes.post(slug)));
  return `
    <item>
      <title>${escapeXml(title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(publishedAt).toUTCString()}</pubDate>
      <description>${escapeXml(excerpt)}</description>
    </item>`;
}

export async function rssFeed(): Promise<string> {
  const [
    {
      data: { profile, seo },
    },
    { data: posts },
  ] = await Promise.all([
    sanityFetch({
      query: siteMetadataQuery,
      perspective: "published",
      stega: false,
    }),
    sanityFetch({
      query: postsQuery,
      params: { limit: FEED_POSTS_LIMIT },
      perspective: "published",
      stega: false,
    }),
  ]);
  assertPublished(profile, "profile");
  const title = titleWithName({ title: "Blog", name: profile.name });
  const description = siteDescription({ statement: profile.statement, seo });
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(title)}</title>
    <link>${escapeXml(absoluteUrl(routes.blog))}</link>
    <description>${escapeXml(description)}</description>
    <atom:link href="${escapeXml(absoluteUrl(routes.feed))}" rel="self" type="application/rss+xml" />${posts.map(feedItem).join("")}
  </channel>
</rss>
`;
}
