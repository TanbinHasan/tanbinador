import { notFound } from "next/navigation";

import { CaseStudy } from "@/features/projects/detail/case-study";
import { ProjectFacts } from "@/features/projects/detail/project-facts";
import { ProjectMedia } from "@/features/projects/detail/project-media";
import { projectKindLabel } from "@/features/projects/project-kinds";
import { sharingImage } from "@/sanity/image";
import { type PreviewOptions, sanityFetch } from "@/sanity/live";
import { projectQuery } from "@/sanity/queries/projects";
import { CoverImage } from "@/shared/components/content/cover-image";
import { PostLinkList } from "@/shared/components/content/post-link-list";
import { EntriesSection, Section } from "@/shared/components/layout/section";
import { RichText } from "@/shared/components/rich-text/rich-text";
import { JsonLd } from "@/shared/components/seo/json-ld";
import { creativeWorkJsonLd } from "@/shared/lib/json-ld";
import { routes } from "@/shared/lib/routes";

const DEEP_DIVE_ID = "deep-dive";

export async function ProjectDetail({
  params,
  preview,
}: Readonly<{
  params: PageProps<"/projects/[slug]">["params"];
  preview: PreviewOptions;
}>) {
  const { slug } = await params;
  const { data: project } = await sanityFetch({
    query: projectQuery,
    params: { slug },
    ...preview,
  });
  if (!project) {
    notFound();
  }
  const {
    title,
    kind,
    summary,
    coverImage,
    problem,
    decision,
    tradeoff,
    outcome,
    media,
    body,
    notes,
    seo,
    author,
    ...facts
  } = project;
  return (
    <>
      <JsonLd
        data={creativeWorkJsonLd({
          path: routes.project(slug),
          title,
          description: summary,
          image: sharingImage(seo?.image, coverImage)?.url,
          author,
        })}
      />
      <header className="mt-8">
        <p className="text-xs tracking-wider text-primary uppercase">
          {projectKindLabel(kind)}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-4 max-w-prose text-muted-foreground">{summary}</p>
        {coverImage ? (
          <CoverImage image={coverImage} preload className="mt-8 max-w-prose" />
        ) : null}
      </header>
      <div className="grid gap-x-12 lg:grid-cols-[1fr_16rem]">
        <ProjectFacts {...facts} />
        <div className="lg:col-start-1 lg:row-start-1">
          <CaseStudy
            problem={problem}
            decision={decision}
            tradeoff={tradeoff}
            outcome={outcome}
          />
          {body ? (
            <Section id={DEEP_DIVE_ID} title="Deep dive">
              <div className="max-w-prose">
                <RichText
                  value={body}
                  topHeadingLevel={3}
                  anchorPrefix={`${DEEP_DIVE_ID}-`}
                />
              </div>
            </Section>
          ) : null}
          <EntriesSection
            id="media"
            title="Media"
            entries={media}
            list={ProjectMedia}
          />
          <EntriesSection
            id="notes"
            title="Notes"
            entries={notes}
            list={PostLinkList}
          />
        </div>
      </div>
    </>
  );
}
