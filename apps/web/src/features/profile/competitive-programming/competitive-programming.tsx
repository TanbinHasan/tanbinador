import type { ResumeQueryResult } from "@/sanity/types";
import { MonthYear } from "@/shared/components/content/date-range";
import { ExternalLink } from "@/shared/components/content/external-link";
import { EntriesSection, Section } from "@/shared/components/layout/section";
import { hasEntries } from "@/shared/lib/entries";

type Resume = NonNullable<ResumeQueryResult>;
type JudgeProfile = NonNullable<Resume["judgeProfiles"]>[number];
type Achievement = NonNullable<Resume["achievements"]>[number];
type PracticeRepo = NonNullable<Resume["practiceRepos"]>[number];

function JudgeProfileList({
  entries,
}: Readonly<{ entries: readonly JudgeProfile[] }>) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {entries.map(({ _key, platform, handle, maxRating, title, url }) => (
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

function AchievementList({
  entries,
}: Readonly<{ entries: readonly Achievement[] }>) {
  return (
    <ol className="space-y-4">
      {entries.map(({ _key, title, event, date, proofUrl }) => (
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

function PracticeRepoList({
  entries,
}: Readonly<{ entries: readonly PracticeRepo[] }>) {
  return (
    <ul className="list-disc space-y-1.5 pl-5 marker:text-primary">
      {entries.map(({ _key, label, url }) => (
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
  if (!hasEntries(judgeProfiles, achievements, practiceRepos)) {
    return null;
  }
  return (
    <Section id="competitive-programming" title="Competitive Programming">
      <div className="space-y-10">
        <EntriesSection
          id="online-judges"
          title="Online judges"
          level={3}
          entries={judgeProfiles}
          list={JudgeProfileList}
        />
        <EntriesSection
          id="achievements"
          title="Achievements"
          level={3}
          entries={achievements}
          list={AchievementList}
        />
        <EntriesSection
          id="practice-repositories"
          title="Practice repositories"
          level={3}
          entries={practiceRepos}
          list={PracticeRepoList}
        />
      </div>
    </Section>
  );
}
