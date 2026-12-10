import type { ReactNode } from "react";

import type { ProjectQueryResult } from "@/sanity/types";
import { DateRange } from "@/shared/components/content/date-range";
import { ExternalLink } from "@/shared/components/content/external-link";

type ProjectDetail = NonNullable<ProjectQueryResult>;

function Fact({
  label,
  children,
}: Readonly<{ label: string; children: ReactNode }>) {
  return (
    <div>
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="mt-1">{children}</dd>
    </div>
  );
}

export function ProjectFacts({
  role,
  collaborators,
  start,
  end,
  stack,
  links,
  responsibilities,
}: Readonly<
  Pick<
    ProjectDetail,
    | "role"
    | "collaborators"
    | "start"
    | "end"
    | "stack"
    | "links"
    | "responsibilities"
  >
>) {
  return (
    <aside
      aria-label="Project facts"
      className="pt-10 lg:col-start-2 lg:row-start-1"
    >
      <dl className="space-y-5 text-sm">
        <Fact label="Role">{role}</Fact>
        <Fact label="Team">{collaborators}</Fact>
        <Fact label="Dates">
          <DateRange start={start} end={end} />
        </Fact>
        <Fact label="Stack">{stack.join(", ")}</Fact>
        {links?.length ? (
          <Fact label="Links">
            <ul className="space-y-1">
              {links.map(({ _key, label, url }) => (
                <li key={_key}>
                  <ExternalLink href={url}>{label}</ExternalLink>
                </li>
              ))}
            </ul>
          </Fact>
        ) : null}
        <Fact label="Responsibilities">
          <ul className="list-disc space-y-1 pl-5 marker:text-primary">
            {responsibilities.map((responsibility, index) => (
              <li key={index}>{responsibility}</li>
            ))}
          </ul>
        </Fact>
      </dl>
    </aside>
  );
}
