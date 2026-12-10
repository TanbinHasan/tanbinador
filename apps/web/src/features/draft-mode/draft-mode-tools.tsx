import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing";

import { ExitDraftMode } from "@/features/draft-mode/exit-draft-mode";
import { SanityLive } from "@/sanity/live";

export async function DraftModeTools() {
  const { isEnabled } = await draftMode();
  if (!isEnabled) {
    return null;
  }
  return (
    <>
      <SanityLive includeDrafts />
      <VisualEditing />
      <ExitDraftMode />
    </>
  );
}
