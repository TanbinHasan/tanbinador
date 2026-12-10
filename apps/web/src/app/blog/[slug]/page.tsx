import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

import { PostDetail } from "@/features/blog/article/post-detail";
import { PostDetailSkeleton } from "@/features/blog/article/post-detail-skeleton";
import { previewOptions, sanityFetch } from "@/sanity/live";
import { postSlugsQuery } from "@/sanity/queries/posts";
import { Container } from "@/shared/components/layout/container";
import { routes } from "@/shared/lib/routes";
import { slugParams } from "@/shared/lib/static-params";

export async function generateStaticParams() {
  const { data: slugs } = await sanityFetch({
    query: postSlugsQuery,
    perspective: "published",
    stega: false,
  });
  return slugParams(slugs);
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const preview = await previewOptions();
  return (
    <Container className="py-16">
      <Link
        href={routes.blog}
        className="inline-flex items-center gap-1.5 rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-reduce:transition-none"
      >
        <ArrowLeft className="size-4" />
        All posts
      </Link>
      <Suspense fallback={<PostDetailSkeleton />}>
        <PostDetail params={params} preview={preview} />
      </Suspense>
    </Container>
  );
}
