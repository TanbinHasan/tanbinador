import type { ReactNode } from "react";

import type { ResumeQueryResult } from "@/sanity/types";
import { MonthYear } from "@/shared/components/content/date-range";
import { ExternalLink } from "@/shared/components/content/external-link";

type Resume = NonNullable<ResumeQueryResult>;
type JudgeProfile = NonNullable<Resume["judgeProfiles"]>[number];
type Achievement = NonNullable<Resume["achievements"]>[number];
type PracticeRepo = NonNullable<Resume["practiceRepos"]>[number];

function Group({
  title,
  children,
}: Readonly<{ title: string; children: ReactNode }>) {
  return (
    <div>
      <h3 className="font-medium">{title}</h3>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function JudgeProfiles({
  profiles,
}: Readonly<{ profiles: readonly JudgeProfile[] }>) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {profiles.map(({ _key, platform, handle, maxRating, title, url }) => (
        <li key={_key} className="rounded-lg border p-4">
          <p className="font-medium">
            <ExternalLink href={url}>{platform}</ExternalLink>
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {[title, maxRating ? `max rating ${maxRating}` : null, handle]
              .filter(Boolean)
              .join(", ")}
          </p>
        </li>
      ))}
    </ul>
  );
}

function Achievements({
  achievements,
}: Readonly<{ achievements: readonly Achievement[] }>) {
  return (
    <ol className="space-y-4">
      {achievements.map(({ _key, title, event, date, proofUrl }) => (
        <li key={_key}>
          <p>
            <ExternalLink href={proofUrl}>{title}</ExternalLink>
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {event}, <MonthYear date={date} />
          </p>
        </li>
      ))}
    </ol>
  );
}

function PracticeRepos({
  repos,
}: Readonly<{ repos: readonly PracticeRepo[] }>) {
  return (
    <ul className="list-disc space-y-1.5 pl-5 marker:text-primary">
      {repos.map(({ _key, label, url }) => (
        <li key={_key}>
          <ExternalLink href={url}>{label}</ExternalLink>
        </li>
      ))}
    </ul>
  );
}

export function CompetitiveProgramming({
  judgeProfiles,
  achievements,
  practiceRepos,
}: Readonly<{
  judgeProfiles: readonly JudgeProfile[] | null;
  achievements: readonly Achievement[] | null;
  practiceRepos: readonly PracticeRepo[] | null;
}>) {
  return (
    <div className="space-y-10">
      {judgeProfiles?.length ? (
        <Group title="Online judges">
          <JudgeProfiles profiles={judgeProfiles} />
        </Group>
      ) : null}
      {achievements?.length ? (
        <Group title="Achievements">
          <Achievements achievements={achievements} />
        </Group>
      ) : null}
      {practiceRepos?.length ? (
        <Group title="Practice repositories">
          <PracticeRepos repos={practiceRepos} />
        </Group>
      ) : null}
    </div>
  );
}
