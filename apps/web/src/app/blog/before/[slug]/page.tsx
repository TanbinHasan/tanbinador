import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { OlderPosts } from "@/features/blog/list/older-posts";
import {
  pageCursors,
  POSTS_FETCH_LIMIT,
} from "@/features/blog/list/pagination";
import { PostListSkeleton } from "@/features/blog/list/post-list-skeleton";
import { metadataOptions, previewOptions, sanityFetch } from "@/sanity/live";
import { olderPostsQuery, postSlugsQuery } from "@/sanity/queries/posts";
import { Container } from "@/shared/components/layout/container";
import { buildMetadata } from "@/shared/lib/metadata";
import { routes } from "@/shared/lib/routes";
import { slugParams } from "@/shared/lib/static-params";

export async function generateStaticParams() {
  const { data: slugs } = await sanityFetch({
    query: postSlugsQuery,
    perspective: "published",
    stega: false,
  });
  return slugParams(pageCursors(slugs));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/before/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { data } = await sanityFetch({
    query: olderPostsQuery,
    params: { before: slug, limit: POSTS_FETCH_LIMIT },
    ...(await metadataOptions()),
  });
  if (!data?.posts.length) {
    notFound();
  }
  return buildMetadata({ title: "Older posts", path: routes.olderPosts(slug) });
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
