import { draftMode } from "next/headers";
import {
  defineLive,
  type LivePerspective,
  type StrictDefinedFetchType,
} from "next-sanity/live";

import { client } from "@/sanity/client";
import { serverEnv } from "@/shared/lib/env.server";

export const SANITY_CONTENT_TAG = "sanity-content";

const live = defineLive({
  // Keeps builds from reusing old raw fetches; next-sanity offers no per-call option.
  client: client.withConfig({ fetch: { cache: "no-store" } }),
  serverToken: serverEnv.SANITY_API_READ_TOKEN,
  browserToken: false,
  strict: true,
});

export const { SanityLive } = live;

export const sanityFetch: StrictDefinedFetchType = async (options) => {
  "use cache";
  return live.sanityFetch({
    ...options,
    tags: [SANITY_CONTENT_TAG, ...(options.tags ?? [])],
  });
};

export type PreviewOptions = Readonly<{
  perspective: LivePerspective;
  stega: boolean;
}>;

const PUBLISHED: PreviewOptions = { perspective: "published", stega: false };
const DRAFTS: PreviewOptions = { perspective: "drafts", stega: true };

export async function previewOptions(): Promise<PreviewOptions> {
  const { isEnabled } = await draftMode();
  return isEnabled ? DRAFTS : PUBLISHED;
}

export async function metadataOptions(): Promise<PreviewOptions> {
  return { ...(await previewOptions()), stega: false };
}
