import type { ResumeQueryResult } from "@/sanity/types";
import { DateRange } from "@/shared/components/content/date-range";
import { ExternalLink } from "@/shared/components/content/external-link";

type ResearchEntry = NonNullable<
  NonNullable<ResumeQueryResult>["research"]
>[number];

const KIND_LABELS: Readonly<Record<ResearchEntry["kind"], string>> = {
  thesis: "Thesis",
  paper: "Paper",
  preprint: "Preprint",
};

export function ResearchList({
  entries,
}: Readonly<{ entries: readonly ResearchEntry[] }>) {
  return (
    <ol className="space-y-8">
      {entries.map(
        ({ _key, title, kind, institution, start, end, summary, proofUrl }) => (
          <li key={_key}>
            <h3 className="font-medium">
              {proofUrl ? (
                <ExternalLink href={proofUrl}>{title}</ExternalLink>
              ) : (
                title
              )}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {institution
                ? `${KIND_LABELS[kind]}, ${institution}`
                : KIND_LABELS[kind]}
              {", "}
              <DateRange start={start} end={end} />
            </p>
            {summary ? <p className="mt-3 max-w-prose">{summary}</p> : null}
          </li>
        ),
      )}
    </ol>
  );
}
