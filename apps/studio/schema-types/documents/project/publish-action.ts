import { useState } from "react";
import {
  isSlug,
  useClient,
  useWorkspace,
  validateDocument,
  type DocumentActionComponent,
  type DocumentActionDescription,
  type DocumentActionProps,
  type DocumentActionsContext,
} from "sanity";
import { PUBLICATION_API_VERSION, readPublishedSlug } from "./slug-lock";
import { project } from "./project";
import { publishProjectWithSlugLock } from "./publish-project";

export function projectDocumentActions(
  actions: DocumentActionComponent[],
  { schemaType }: DocumentActionsContext,
): DocumentActionComponent[] {
  if (schemaType !== project.name) {
    return actions;
  }

  return actions.map((action) =>
    action.action === "publish" ? withProjectSlugLock(action) : action,
  );
}

function withProjectSlugLock(
  usePublishAction: DocumentActionComponent,
): DocumentActionComponent {
  function PublishProject(
    props: Readonly<DocumentActionProps>,
  ): DocumentActionDescription | null {
    const action = usePublishAction(props);
    const client = useClient({ apiVersion: PUBLICATION_API_VERSION });
    const workspace = useWorkspace();
    const [isPublishing, setIsPublishing] = useState(false);
    const [failure, setFailure] = useState<string>();
    const { draft, published } = props;

    if (
      !action ||
      !draft ||
      props.release ||
      props.version ||
      readPublishedSlug(draft) !== undefined
    ) {
      return action;
    }

    const currentDraft = draft;
    const slug = isSlug(draft.slug) ? draft.slug.current : undefined;
    const isDisabled = action.disabled || !slug || isPublishing;

    async function handlePublish(): Promise<void> {
      if (isDisabled || !slug) {
        return;
      }

      setIsPublishing(true);
      setFailure(undefined);

      try {
        const markers = await validateDocument({
          document: currentDraft,
          workspace,
          environment: "studio",
        });
        if (markers.some(({ level }) => level === "error")) {
          setFailure("Review the Project validation errors before publishing.");
          return;
        }

        await publishProjectWithSlugLock(client, {
          draft: currentDraft,
          publishedRevision: published?._rev,
          slug,
        });
      } catch {
        setFailure(
          "The project could not be published. Refresh and try again.",
        );
      } finally {
        setIsPublishing(false);
      }
    }

    return {
      ...action,
      disabled: isDisabled,
      label: isPublishing ? "Publishing..." : action.label,
      onHandle() {
        void handlePublish();
      },
      dialog: failure
        ? {
            type: "dialog",
            header: "Project was not published",
            content: failure,
            onClose: () => setFailure(undefined),
          }
        : action.dialog,
    };
  }

  PublishProject.action = usePublishAction.action;
  return PublishProject;
}
