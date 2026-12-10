import { draftMode } from "next/headers";

import { routes } from "@/shared/lib/routes";

const SEE_OTHER = 303;

export async function POST(request: Request) {
  (await draftMode()).disable();
  return Response.redirect(new URL(routes.home, request.url), SEE_OTHER);
}
