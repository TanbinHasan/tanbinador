import { Skeleton } from "@/shared/components/ui/skeleton";

export function PostDetailSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading post"
      className="mt-8 max-w-prose space-y-4 motion-reduce:*:animate-none"
    >
      <Skeleton className="h-9 w-2/3" />
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  );
}
