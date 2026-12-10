import { Suspense } from "react";

import { OlderPosts } from "@/features/blog/list/older-posts";
import { pageCursors } from "@/features/blog/list/pagination";
import { PostListSkeleton } from "@/features/blog/list/post-list-skeleton";
import { previewOptions, sanityFetch } from "@/sanity/live";
import { postSlugsQuery } from "@/sanity/queries/posts";
import { Container } from "@/shared/components/layout/container";
import { slugParams } from "@/shared/lib/static-params";

export async function generateStaticParams() {
  const { data: slugs } = await sanityFetch({
    query: postSlugsQuery,
    perspective: "published",
    stega: false,
  });
  return slugParams(pageCursors(slugs));
}

export default async function OlderPostsPage({
  params,
}: PageProps<"/blog/before/[slug]">) {
  const preview = await previewOptions();
  return (
    <Container className="py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Blog</h1>
      <Suspense fallback={<PostListSkeleton />}>
        <OlderPosts params={params} preview={preview} />
      </Suspense>
    </Container>
  );
}
