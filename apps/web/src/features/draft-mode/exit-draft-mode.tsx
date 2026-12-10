"use client";

import { useIsPresentationTool } from "next-sanity/hooks";

import { Button } from "@/shared/components/ui/button";
import { routes } from "@/shared/lib/routes";

export function ExitDraftMode() {
  const isPresentationTool = useIsPresentationTool();
  if (isPresentationTool !== false) {
    return null;
  }
  return (
    <aside
      aria-label="Draft mode"
      className="fixed inset-x-0 bottom-4 z-50 mx-auto flex w-fit items-center gap-3 rounded-lg border bg-background px-4 py-2 text-sm shadow-lg"
    >
      <p>Draft mode: showing unpublished changes</p>
      <form method="POST" action={routes.disableDraftMode}>
        <Button type="submit" size="sm" variant="outline">
          Exit
        </Button>
      </form>
    </aside>
  );
}
