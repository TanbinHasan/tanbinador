import { BotIdClient } from "botid/client";

import { serverEnv } from "@/shared/lib/env.server";
import { routes } from "@/shared/lib/routes";

export function BotProtection() {
  if (!serverEnv.VERCEL) {
    return null;
  }
  return <BotIdClient protect={[{ path: routes.contact, method: "POST" }]} />;
}
