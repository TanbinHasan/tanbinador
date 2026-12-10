import type { ResumeQueryResult } from "@/sanity/types";
import { DateRange } from "@/shared/components/content/date-range";

type EducationEntry = NonNullable<
  NonNullable<ResumeQueryResult>["education"]
>[number];

export function EducationList({
  entries,
}: Readonly<{ entries: readonly EducationEntry[] }>) {
  return (
    <ol className="space-y-8">
      {entries.map(({ _key, institution, degree, start, end, grade }) => (
        <li key={_key}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="font-medium">{degree}</h3>
            <p className="text-sm text-muted-foreground">
              <DateRange start={start} end={end} />
            </p>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            {grade ? `${institution}, ${grade}` : institution}
          </p>
        </li>
      ))}
    </ol>
  );
}
