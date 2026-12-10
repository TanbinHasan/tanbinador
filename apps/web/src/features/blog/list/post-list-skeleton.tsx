import { Skeleton } from "@/shared/components/ui/skeleton";

export function PostListSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading posts"
      className="mt-8 max-w-prose space-y-4 motion-reduce:*:animate-none"
    >
      <Skeleton className="h-6 w-2/3" />
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-4 w-full" />
    </div>
  );
}
