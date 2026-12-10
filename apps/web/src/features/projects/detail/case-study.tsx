import type { ProjectQueryResult } from "@/sanity/types";
import { Section } from "@/shared/components/layout/section";

type CaseStudyFields = Pick<
  NonNullable<ProjectQueryResult>,
  "problem" | "decision" | "tradeoff" | "outcome"
>;

const CASE_STUDY_SECTIONS: readonly Readonly<{
  id: keyof CaseStudyFields;
  title: string;
}>[] = [
  { id: "problem", title: "Problem" },
  { id: "decision", title: "Decision" },
  { id: "tradeoff", title: "Trade-off" },
  { id: "outcome", title: "Outcome" },
];

export function CaseStudy(caseStudy: Readonly<CaseStudyFields>) {
  return (
    <div className="lg:col-start-1 lg:row-start-1">
      {CASE_STUDY_SECTIONS.map(({ id, title }) => (
        <Section key={id} id={id} title={title}>
          <p className="max-w-prose whitespace-pre-line">{caseStudy[id]}</p>
        </Section>
      ))}
    </div>
  );
}
