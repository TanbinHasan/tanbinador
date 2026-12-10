import Link from "next/link";

import type { HomeProfileQueryResult } from "@/sanity/types";
import { DateRange } from "@/shared/components/content/date-range";
import { Button } from "@/shared/components/ui/button";
import { routes } from "@/shared/lib/routes";

type ExperienceSummaryEntry = NonNullable<
  NonNullable<HomeProfileQueryResult>["experience"]
>[number];

export function ExperienceSummary({
  entries,
}: Readonly<{ entries: readonly ExperienceSummaryEntry[] }>) {
  return (
    <>
      <ol className="space-y-4">
        {entries.map(({ _key, role, organization, start, end }) => (
          <li
            key={_key}
            className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"
          >
            <p>
              <span className="font-medium">{role}</span>
              <span className="text-muted-foreground">, {organization}</span>
            </p>
            <p className="text-sm text-muted-foreground">
              <DateRange start={start} end={end} />
            </p>
          </li>
        ))}
      </ol>
      <Button asChild variant="outline" className="mt-6">
        <Link href={routes.resume}>Full resume</Link>
      </Button>
    </>
  );
}
