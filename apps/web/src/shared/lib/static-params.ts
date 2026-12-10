const PLACEHOLDER_SLUG = "__placeholder__";

// Cache Components fails the build on an empty list; the placeholder renders not-found.
export function slugParams(slugs: readonly string[]): { slug: string }[] {
  return (slugs.length ? slugs : [PLACEHOLDER_SLUG]).map((slug) => ({ slug }));
}
