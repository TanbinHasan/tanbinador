import { notFound } from "next/navigation";

import { PostList } from "@/features/blog/list/post-list";
import { sanityFetch } from "@/sanity/live";
import { postsQuery } from "@/sanity/queries/posts";
import { Container } from "@/shared/components/layout/container";

export default async function BlogPage() {
  const { data: posts } = await sanityFetch({
    query: postsQuery,
    perspective: "published",
    stega: false,
  });
  if (!posts.length) {
    notFound();
  }
  return (
    <Container className="py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Blog</h1>
      <PostList entries={posts} />
    </Container>
  );
}
