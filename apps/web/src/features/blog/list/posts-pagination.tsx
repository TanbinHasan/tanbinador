import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

import { Button } from "@/shared/components/ui/button";
import { routes } from "@/shared/lib/routes";

export function PostsPagination({
  olderCursor,
  isFirstPage,
}: Readonly<{ olderCursor: string | null; isFirstPage: boolean }>) {
  if (isFirstPage && !olderCursor) {
    return null;
  }
  return (
    <nav aria-label="Blog pages" className="mt-12 flex max-w-prose gap-4">
      {isFirstPage ? null : (
        <Button asChild variant="outline">
          <Link href={routes.blog}>
            <ArrowLeft />
            Latest posts
          </Link>
        </Button>
      )}
      {olderCursor ? (
        <Button asChild variant="outline" className="ml-auto">
          <Link href={routes.olderPosts(olderCursor)}>
            Older posts
            <ArrowRight />
          </Link>
        </Button>
      ) : null}
    </nav>
  );
}
