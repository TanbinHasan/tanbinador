import Link from "next/link";

import type { PostsQueryResult } from "@/sanity/types";
import { CoverImage } from "@/shared/components/content/cover-image";
import { FullDate } from "@/shared/components/content/date-range";
import { routes } from "@/shared/lib/routes";

export function PostList({
  entries,
}: Readonly<{ entries: readonly PostsQueryResult[number][] }>) {
  return (
    <ol className="mt-8 max-w-prose space-y-8">
      {entries.map(({ _id, title, slug, excerpt, publishedAt, coverImage }) => (
        <li key={_id}>
          {coverImage ? (
            <CoverImage image={coverImage} className="mb-4" />
          ) : null}
          <h2 className="text-lg font-medium">
            <Link
              href={routes.post(slug)}
              className="rounded-sm underline decoration-primary/50 underline-offset-4 transition-colors hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-reduce:transition-none"
            >
              {title}
            </Link>
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            <FullDate date={publishedAt} />
          </p>
          <p className="mt-3 text-muted-foreground">{excerpt}</p>
        </li>
      ))}
    </ol>
  );
}
