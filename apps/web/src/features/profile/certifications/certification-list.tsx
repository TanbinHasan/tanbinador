import type { ResumeQueryResult } from "@/sanity/types";
import { MonthYear } from "@/shared/components/content/date-range";
import { ExternalLink } from "@/shared/components/content/external-link";

type CertificationEntry = NonNullable<
  NonNullable<ResumeQueryResult>["certifications"]
>[number];

export function CertificationList({
  entries,
}: Readonly<{ entries: readonly CertificationEntry[] }>) {
  return (
    <ol className="space-y-6">
      {entries.map(({ _key, title, issuer, date, credentialUrl }) => (
        <li key={_key}>
          <h3 className="font-medium">
            {credentialUrl ? (
              <ExternalLink href={credentialUrl}>{title}</ExternalLink>
            ) : (
              title
            )}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {issuer}, <MonthYear date={date} />
          </p>
        </li>
      ))}
    </ol>
  );
}
