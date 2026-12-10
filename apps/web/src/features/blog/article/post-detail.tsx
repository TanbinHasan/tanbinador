import { notFound } from "next/navigation";

import { type PreviewOptions, sanityFetch } from "@/sanity/live";
import { postQuery } from "@/sanity/queries/posts";
import { CoverImage } from "@/shared/components/content/cover-image";
import { FullDate } from "@/shared/components/content/date-range";
import { RichText } from "@/shared/components/rich-text/rich-text";

export async function PostDetail({
  params,
  preview,
}: Readonly<{
  params: PageProps<"/blog/[slug]">["params"];
  preview: PreviewOptions;
}>) {
  const { slug } = await params;
  const { data: post } = await sanityFetch({
    query: postQuery,
    params: { slug },
    ...preview,
  });
  if (!post) {
    notFound();
  }
  const { title, publishedAt, coverImage, body } = post;
  return (
    <article className="mt-8 max-w-prose">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          <FullDate date={publishedAt} />
        </p>
        {coverImage ? (
          <CoverImage image={coverImage} preload className="mt-8" />
        ) : null}
      </header>
      <div className="mt-10">
        <RichText value={body} />
      </div>
    </article>
  );
}
