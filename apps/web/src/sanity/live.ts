import { defineLive, type StrictDefinedFetchType } from "next-sanity/live";

import { client } from "@/sanity/client";
import { serverEnv } from "@/shared/lib/env.server";

const live = defineLive({
  client,
  serverToken: serverEnv.SANITY_API_READ_TOKEN,
  browserToken: false,
  strict: true,
});

export const sanityFetch: StrictDefinedFetchType = async (options) => {
  "use cache";
  return live.sanityFetch(options);
};
