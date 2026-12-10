import type { Metadata } from "next";
import Link from "next/link";

import { PageStatus } from "@/shared/components/feedback/page-status";
import { Button } from "@/shared/components/ui/button";
import { routes } from "@/shared/lib/routes";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageStatus
      title="Page not found"
      description="This page does not exist or has moved."
      action={
        <Button asChild>
          <Link href={routes.home}>Back to home</Link>
        </Button>
      }
    />
  );
}
