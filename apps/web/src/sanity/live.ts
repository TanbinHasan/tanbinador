import { defineLive } from "next-sanity/live";

import { client } from "@/sanity/client";
import { serverEnv } from "@/shared/lib/env.server";

export const { sanityFetch } = defineLive({
  client,
  serverToken: serverEnv.SANITY_API_READ_TOKEN,
  browserToken: false,
  strict: true,
});
