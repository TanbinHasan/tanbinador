import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { ProjectDetail } from "@/features/projects/detail/project-detail";
import { ProjectDetailSkeleton } from "@/features/projects/detail/project-detail-skeleton";
import { metadataOptions, previewOptions, sanityFetch } from "@/sanity/live";
import { projectQuery, projectSlugsQuery } from "@/sanity/queries/projects";
import { Container } from "@/shared/components/layout/container";
import { buildMetadata } from "@/shared/lib/metadata";
import { routes } from "@/shared/lib/routes";
import { slugParams } from "@/shared/lib/static-params";

export async function generateStaticParams() {
  const { data: slugs } = await sanityFetch({
    query: projectSlugsQuery,
    perspective: "published",
    stega: false,
  });
  return slugParams(slugs);
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { data: project } = await sanityFetch({
    query: projectQuery,
    params: { slug },
    ...(await metadataOptions()),
  });
  if (!project) {
    notFound();
  }
  return buildMetadata({
    title: project.title,
    description: project.summary,
    image: project.coverImage,
    seo: project.seo,
    path: routes.project(slug),
  });
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const preview = await previewOptions();
  return (
    <Container className="py-16">
      <Link
        href={routes.projects}
        className="inline-flex items-center gap-1.5 rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-reduce:transition-none"
      >
        <ArrowLeft className="size-4" />
        All projects
      </Link>
      <Suspense fallback={<ProjectDetailSkeleton />}>
        <ProjectDetail params={params} preview={preview} />
      </Suspense>
    </Container>
  );
}
