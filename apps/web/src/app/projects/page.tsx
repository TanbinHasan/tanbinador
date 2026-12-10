import { notFound } from "next/navigation";

import { ProjectList } from "@/features/projects/list/project-list";
import { previewOptions, sanityFetch } from "@/sanity/live";
import { projectsQuery } from "@/sanity/queries/projects";
import { Container } from "@/shared/components/layout/container";

export default async function ProjectsPage() {
  const { data: projects } = await sanityFetch({
    query: projectsQuery,
    ...(await previewOptions()),
  });
  if (!projects.length) {
    notFound();
  }
  return (
    <Container className="py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Projects</h1>
      <ProjectList entries={projects} />
    </Container>
  );
}
