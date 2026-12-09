import { getPublishedId, type SanityClient, type SanityDocument } from "sanity";
import { PUBLICATION_TIMEOUT_MS, publishedSlugField } from "./slug-lock";

interface ProjectPublication {
  readonly draft: SanityDocument;
  readonly publishedRevision?: string;
  readonly slug: string;
}

export async function publishProjectWithSlugLock(
  client: SanityClient,
  { draft, publishedRevision, slug }: ProjectPublication,
): Promise<void> {
  const publishedId = getPublishedId(draft._id);

  await client.action(
    [
      {
        actionType: "sanity.action.document.edit",
        draftId: draft._id,
        publishedId,
        patch: {
          ifRevisionID: draft._rev,
          set: {
            [publishedSlugField.name]: { documentId: publishedId, value: slug },
          },
        },
      },
      {
        actionType: "sanity.action.document.publish",
        draftId: draft._id,
        publishedId,
        ifPublishedRevisionId: publishedRevision,
      },
    ],
    { timeout: PUBLICATION_TIMEOUT_MS },
  );
}
