import type { ResumeQueryResult } from "@/sanity/types";

type SkillGroup = NonNullable<
  NonNullable<ResumeQueryResult>["skillGroups"]
>[number];

export function SkillGroups({
  entries,
}: Readonly<{ entries: readonly SkillGroup[] }>) {
  return (
    <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-[12rem_1fr]">
      {entries.map(({ _key, label, skills }) => (
        <div key={_key} className="contents">
          <dt className="font-medium">{label}</dt>
          <dd className="text-muted-foreground">{skills.join(", ")}</dd>
        </div>
      ))}
    </dl>
  );
}
