import Link from "next/link";

import { PROJECT_KIND_LABELS } from "@/features/projects/project-kinds";
import type { ProjectsQueryResult } from "@/sanity/types";
import { routes } from "@/shared/lib/routes";

export function ProjectList({
  entries,
}: Readonly<{ entries: ProjectsQueryResult }>) {
  return (
    <ul className="mt-8 grid gap-4 sm:grid-cols-2">
      {entries.map(({ _id, title, slug, kind, summary, stack }) => (
        <li
          key={_id}
          className="relative rounded-lg border p-5 transition-colors hover:border-primary/50 motion-reduce:transition-none"
        >
          <p className="text-xs tracking-wider text-primary uppercase">
            {PROJECT_KIND_LABELS[kind]}
          </p>
          <h2 className="mt-2 text-lg font-medium">
            <Link
              href={routes.project(slug)}
              className="rounded-sm after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {title}
            </Link>
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">{summary}</p>
          <p className="mt-4 text-xs text-muted-foreground">
            {stack.join(", ")}
          </p>
        </li>
      ))}
    </ul>
  );
}
