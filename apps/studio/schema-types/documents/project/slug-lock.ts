import {
  defineField,
  getPublishedId,
  type SanityDocument,
  type ValidationContext,
} from "sanity";

export const PUBLICATION_API_VERSION = "2025-02-19";
export const PUBLICATION_TIMEOUT_MS = 5000;

const LOCKED_SLUG_MESSAGE = "The slug cannot change after first publication.";
const PUBLISHED_SLUG_QUERY = "*[_id == $id][0].slug.current";

export const publishedSlugField = defineField({
  name: "publishedSlug",
  type: "object",
  hidden: true,
  readOnly: true,
  fields: [
    defineField({ name: "documentId", type: "string" }),
    defineField({ name: "value", type: "string" }),
  ],
});

export function readPublishedSlug(
  document: SanityDocument,
): string | undefined {
  const record = document[publishedSlugField.name];
  if (
    typeof record === "object" &&
    record !== null &&
    "documentId" in record &&
    record.documentId === getPublishedId(document._id) &&
    "value" in record &&
    typeof record.value === "string"
  ) {
    return record.value;
  }
  return undefined;
}

export async function validatePublishedSlug(
  slug: string,
  { document, getClient, signal }: ValidationContext,
): Promise<true | string> {
  if (!document) {
    return true;
  }

  const recordedSlug = readPublishedSlug(document);
  const publishedSlug =
    recordedSlug ??
    (await getClient({ apiVersion: PUBLICATION_API_VERSION })
      .withConfig({
        useCdn: false,
        perspective: "published",
        timeout: PUBLICATION_TIMEOUT_MS,
        maxRetries: 1,
      })
      .fetch<string | null>(
        PUBLISHED_SLUG_QUERY,
        { id: getPublishedId(document._id) },
        { signal },
      ));

  return (
    publishedSlug === null || publishedSlug === slug || LOCKED_SLUG_MESSAGE
  );
}
