import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";

import { SANITY_CONTENT_TAG } from "@/sanity/live";
import { serverEnv } from "@/shared/lib/env.server";

export async function POST(request: NextRequest) {
  const { isValidSignature } = await parseBody(
    request,
    serverEnv.SANITY_REVALIDATE_SECRET,
  );
  if (isValidSignature !== true) {
    return Response.json({ message: "Invalid signature" }, { status: 401 });
  }
  revalidateTag(SANITY_CONTENT_TAG, { expire: 0 });
  return Response.json({ revalidated: true });
}
