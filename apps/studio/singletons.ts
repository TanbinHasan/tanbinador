import type { DocumentActionComponent, DocumentActionsContext } from "sanity";
import { profile } from "./schema-types/documents/profile/profile";
import { siteSettings } from "./schema-types/documents/site-settings";

export const SINGLETONS = [profile.name, siteSettings.name];

const ACTIONS_HIDDEN_ON_SINGLETONS = new Set<DocumentActionComponent["action"]>(
  ["duplicate", "delete"],
);

export function hideActionsOnSingletons(
  actions: DocumentActionComponent[],
  context: DocumentActionsContext,
): DocumentActionComponent[] {
  if (context.singleton === undefined) {
    return actions;
  }
  return actions.filter(
    ({ action }) => !ACTIONS_HIDDEN_ON_SINGLETONS.has(action),
  );
}
