import { notFound } from "next/navigation";

import {
  POSTS_FETCH_LIMIT,
  toPostsPage,
} from "@/features/blog/list/pagination";
import { PostList } from "@/features/blog/list/post-list";
import { PostsPagination } from "@/features/blog/list/posts-pagination";
import { sanityFetch } from "@/sanity/live";
import { olderPostsQuery } from "@/sanity/queries/posts";

export async function OlderPosts({
  params,
}: Readonly<{ params: PageProps<"/blog/before/[slug]">["params"] }>) {
  const { slug } = await params;
  const { data } = await sanityFetch({
    query: olderPostsQuery,
    params: { before: slug, limit: POSTS_FETCH_LIMIT },
    perspective: "published",
    stega: false,
  });
  if (!data?.posts.length) {
    notFound();
  }
  const { posts, olderCursor } = toPostsPage(data.posts);
  return (
    <>
      <PostList entries={posts} />
      <PostsPagination olderCursor={olderCursor} isFirstPage={false} />
    </>
  );
}
