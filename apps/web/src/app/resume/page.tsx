import { notFound } from "next/navigation";

import { CertificationList } from "@/features/profile/certifications/certification-list";
import { CompetitiveProgramming } from "@/features/profile/competitive-programming/competitive-programming";
import { EducationList } from "@/features/profile/education/education-list";
import { ExperienceList } from "@/features/profile/experience/experience-list";
import { ResearchList } from "@/features/profile/research/research-list";
import { ResumePdfLink } from "@/features/profile/resume-pdf/resume-pdf-link";
import { SkillGroups } from "@/features/profile/skills/skill-groups";
import { ProfileJsonLd } from "@/features/profile/structured-data/profile-json-ld";
import { assertPublished } from "@/sanity/assert-published";
import { previewOptions, sanityFetch } from "@/sanity/live";
import { resumeQuery } from "@/sanity/queries/profile";
import { Container } from "@/shared/components/layout/container";
import { EntriesSection } from "@/shared/components/layout/section";
import { hasEntries } from "@/shared/lib/entries";
import { buildMetadata } from "@/shared/lib/metadata";
import { routes } from "@/shared/lib/routes";

export const metadata = buildMetadata({ title: "Resume", path: routes.resume });

export default async function ResumePage() {
  const preview = await previewOptions();
  const { data: resume } = await sanityFetch({
    query: resumeQuery,
    ...preview,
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
  if (
    !resumePdf &&
    !hasEntries(
      experience,
      education,
      research,
      skillGroups,
      judgeProfiles,
      achievements,
      practiceRepos,
      certifications,
    )
  ) {
    notFound();
  }
  return (
    <Container className="py-16">
      <ProfileJsonLd preview={preview} />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold tracking-tight">Resume</h1>
        {resumePdf ? <ResumePdfLink {...resumePdf} /> : null}
      </div>
      <EntriesSection
        id="experience"
        title="Experience"
        entries={experience}
        list={ExperienceList}
      />
      <EntriesSection
        id="education"
        title="Education"
        entries={education}
        list={EducationList}
      />
      <EntriesSection
        id="research"
        title="Research"
        entries={research}
        list={ResearchList}
      />
      <EntriesSection
        id="skills"
        title="Skills"
        entries={skillGroups}
        list={SkillGroups}
      />
      <CompetitiveProgramming
        judgeProfiles={judgeProfiles}
        achievements={achievements}
        practiceRepos={practiceRepos}
      />
      <EntriesSection
        id="certifications"
        title="Certifications"
        entries={certifications}
        list={CertificationList}
      />
    </Container>
  );
}
