import { Skeleton } from "@/shared/components/ui/skeleton";

export function ProjectDetailSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading project"
      className="mt-8 space-y-4 motion-reduce:*:animate-none"
    >
      <Skeleton className="h-3 w-20" />
      <Skeleton className="h-9 w-2/3" />
      <Skeleton className="h-4 w-full max-w-prose" />
      <Skeleton className="h-4 w-1/2 max-w-prose" />
    </div>
  );
}
