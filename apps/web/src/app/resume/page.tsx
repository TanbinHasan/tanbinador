import { notFound } from "next/navigation";

import { CertificationList } from "@/features/profile/certifications/certification-list";
import { CompetitiveProgramming } from "@/features/profile/competitive-programming/competitive-programming";
import { EducationList } from "@/features/profile/education/education-list";
import { ExperienceList } from "@/features/profile/experience/experience-list";
import { ResearchList } from "@/features/profile/research/research-list";
import { ResumePdfLink } from "@/features/profile/resume-pdf/resume-pdf-link";
import { SkillGroups } from "@/features/profile/skills/skill-groups";
import { assertPublished } from "@/sanity/assert-published";
import { sanityFetch } from "@/sanity/live";
import { resumeQuery } from "@/sanity/queries/profile";
import { Container } from "@/shared/components/layout/container";
import { Section } from "@/shared/components/layout/section";

export default async function ResumePage() {
  const { data: resume } = await sanityFetch({
    query: resumeQuery,
    perspective: "published",
    stega: false,
  });
  assertPublished(resume, "profile");
  const {
    experience,
    education,
    research,
    skillGroups,
    judgeProfiles,
    achievements,
    practiceRepos,
    certifications,
    resumePdf,
  } = resume;
  const hasCompetitiveProgramming = [
    judgeProfiles,
    achievements,
    practiceRepos,
  ].some((group) => group?.length);
  if (
    !resumePdf &&
    !hasCompetitiveProgramming &&
    ![experience, education, research, skillGroups, certifications].some(
      (group) => group?.length,
    )
  ) {
    notFound();
  }
  return (
    <Container className="py-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold tracking-tight">Resume</h1>
        {resumePdf ? <ResumePdfLink {...resumePdf} /> : null}
      </div>
      {experience?.length ? (
        <Section id="experience" title="Experience">
          <ExperienceList entries={experience} />
        </Section>
      ) : null}
      {education?.length ? (
        <Section id="education" title="Education">
          <EducationList entries={education} />
        </Section>
      ) : null}
      {research?.length ? (
        <Section id="research" title="Research">
          <ResearchList entries={research} />
        </Section>
      ) : null}
      {skillGroups?.length ? (
        <Section id="skills" title="Skills">
          <SkillGroups groups={skillGroups} />
        </Section>
      ) : null}
      {hasCompetitiveProgramming ? (
        <Section id="competitive-programming" title="Competitive Programming">
          <CompetitiveProgramming
            judgeProfiles={judgeProfiles}
            achievements={achievements}
            practiceRepos={practiceRepos}
          />
        </Section>
      ) : null}
      {certifications?.length ? (
        <Section id="certifications" title="Certifications">
          <CertificationList entries={certifications} />
        </Section>
      ) : null}
    </Container>
  );
}
