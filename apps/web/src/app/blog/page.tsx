import { notFound } from "next/navigation";

import {
  POSTS_FETCH_LIMIT,
  toPostsPage,
} from "@/features/blog/list/pagination";
import { PostList } from "@/features/blog/list/post-list";
import { PostsPagination } from "@/features/blog/list/posts-pagination";
import { previewOptions, sanityFetch } from "@/sanity/live";
import { postsQuery } from "@/sanity/queries/posts";
import { Container } from "@/shared/components/layout/container";
import { buildMetadata } from "@/shared/lib/metadata";
import { routes } from "@/shared/lib/routes";

export const metadata = buildMetadata({ title: "Blog", path: routes.blog });

export default async function BlogPage() {
  const { data } = await sanityFetch({
    query: postsQuery,
    params: { limit: POSTS_FETCH_LIMIT },
    ...(await previewOptions()),
  });
  if (!data.length) {
    notFound();
  }
  const { posts, olderCursor } = toPostsPage(data);
  return (
    <Container className="py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Blog</h1>
      <PostList entries={posts} />
      <PostsPagination olderCursor={olderCursor} isFirstPage />
    </Container>
  );
}
