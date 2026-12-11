import { rssFeed } from "@/features/blog/feed/rss-feed";

export async function GET(): Promise<Response> {
  return new Response(await rssFeed(), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
