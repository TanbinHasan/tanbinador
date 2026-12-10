"use client";

import { PageStatus } from "@/shared/components/feedback/page-status";
import { Button } from "@/shared/components/ui/button";

export default function RouteError({ retry }: Readonly<{ retry: () => void }>) {
  return (
    <PageStatus
      title="Something went wrong"
      description="This page failed to load. Try again, or come back later."
      action={<Button onClick={retry}>Try again</Button>}
    />
  );
}
