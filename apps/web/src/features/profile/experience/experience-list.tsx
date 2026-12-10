import type { ResumeQueryResult } from "@/sanity/types";
import { DateRange } from "@/shared/components/content/date-range";

type ExperienceEntry = NonNullable<
  NonNullable<ResumeQueryResult>["experience"]
>[number];

export function ExperienceList({
  entries,
}: Readonly<{ entries: readonly ExperienceEntry[] }>) {
  return (
    <ol className="space-y-10">
      {entries.map(
        ({ _key, role, organization, location, start, end, highlights }) => (
          <li key={_key}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-medium">{role}</h3>
              <p className="text-sm text-muted-foreground">
                <DateRange start={start} end={end} />
              </p>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {location ? `${organization}, ${location}` : organization}
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-primary">
              {highlights.map((highlight, index) => (
                <li key={index}>{highlight}</li>
              ))}
            </ul>
          </li>
        ),
      )}
    </ol>
  );
}
