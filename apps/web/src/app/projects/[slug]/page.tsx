import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

import { ProjectDetail } from "@/features/projects/detail/project-detail";
import { ProjectDetailSkeleton } from "@/features/projects/detail/project-detail-skeleton";
import { previewOptions, sanityFetch } from "@/sanity/live";
import { projectSlugsQuery } from "@/sanity/queries/projects";
import { Container } from "@/shared/components/layout/container";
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
