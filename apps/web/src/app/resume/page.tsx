import { notFound } from "next/navigation";

import { EducationList } from "@/features/profile/education/education-list";
import { ExperienceList } from "@/features/profile/experience/experience-list";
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
  const { experience, education } = resume;
  if (!experience?.length && !education?.length) {
    notFound();
  }
  return (
    <Container className="py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Resume</h1>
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
    </Container>
  );
}
