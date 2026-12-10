import { stegaClean, toPlainText } from "next-sanity";

import type { RichTextValue } from "@/shared/components/rich-text/rich-text";

const HEADING_STYLES: ReadonlySet<string> = new Set(["h2", "h3"]);
const FALLBACK_SLUG = "section";
const FIRST_DUPLICATE_SUFFIX = 2;

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function uniqueSlug(base: string, taken: ReadonlySet<string>): string {
  let slug = base;
  for (let suffix = FIRST_DUPLICATE_SUFFIX; taken.has(slug); suffix += 1) {
    slug = `${base}-${suffix}`;
  }
  return slug;
}

export function headingAnchors(
  value: RichTextValue,
  prefix: string,
): ReadonlyMap<string, string> {
  const anchors = new Map<string, string>();
  const taken = new Set<string>();
  for (const block of value) {
    if (
      block._type !== "block" ||
      !HEADING_STYLES.has(stegaClean(block.style) ?? "")
    ) {
      continue;
    }
    const base = slugify(stegaClean(toPlainText([block]))) || FALLBACK_SLUG;
    const anchor = uniqueSlug(base, taken);
    taken.add(anchor);
    anchors.set(block._key, `${prefix}${anchor}`);
  }
  return anchors;
}
