import Link from "next/link";

import type { LatestPostsQueryResult } from "@/sanity/types";
import { PostLinkList } from "@/shared/components/content/post-link-list";
import { Button } from "@/shared/components/ui/button";
import { routes } from "@/shared/lib/routes";

export function LatestPosts({
  entries,
}: Readonly<{ entries: readonly LatestPostsQueryResult[number][] }>) {
  return (
    <>
      <PostLinkList entries={entries} />
      <Button asChild variant="outline" className="mt-6">
        <Link href={routes.blog}>All posts</Link>
      </Button>
    </>
  );
}
