import Link from "next/link";

import type { ProjectQueryResult } from "@/sanity/types";
import { FullDate } from "@/shared/components/content/date-range";
import { routes } from "@/shared/lib/routes";

type ProjectNote = NonNullable<ProjectQueryResult>["notes"][number];

export function ProjectNotes({
  entries,
}: Readonly<{ entries: readonly ProjectNote[] }>) {
  return (
    <ol className="max-w-prose space-y-3">
      {entries.map(({ _id, title, slug, publishedAt }) => (
        <li
          key={_id}
          className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"
        >
          <Link
            href={routes.post(slug)}
            className="rounded-sm underline decoration-primary/50 underline-offset-4 transition-colors hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-reduce:transition-none"
          >
            {title}
          </Link>
          <span className="text-sm text-muted-foreground">
            <FullDate date={publishedAt} />
          </span>
        </li>
      ))}
    </ol>
  );
}
