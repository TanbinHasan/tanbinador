import Link from "next/link";
import type { StegaBranded } from "next-sanity";

import { projectKindLabel } from "@/features/projects/project-kinds";
import type { ProjectsQueryResult } from "@/sanity/types";
import { CoverImage } from "@/shared/components/content/cover-image";
import { routes } from "@/shared/lib/routes";

const CARD_IMAGE_SIZES =
  "(min-width: 64rem) 30rem, (min-width: 40rem) 50vw, 100vw";

export function ProjectList({
  entries,
}: Readonly<{ entries: StegaBranded<ProjectsQueryResult> }>) {
  return (
    <ul className="mt-8 grid gap-4 sm:grid-cols-2">
      {entries.map(({ _id, title, slug, kind, summary, stack, coverImage }) => (
        <li
          key={_id}
          className="relative rounded-lg border p-5 transition-colors hover:border-primary/50 motion-reduce:transition-none"
        >
          {coverImage ? (
            <CoverImage
              image={coverImage}
              sizes={CARD_IMAGE_SIZES}
              className="mb-4"
            />
          ) : null}
          <p className="text-xs tracking-wider text-primary uppercase">
            {projectKindLabel(kind)}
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
