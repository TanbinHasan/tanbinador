import { env } from "@/shared/lib/env";

export function absoluteUrl(path: string): string {
  return new URL(path, env.NEXT_PUBLIC_SITE_URL).href;
}
