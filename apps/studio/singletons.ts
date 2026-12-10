import type { DocumentActionComponent, DocumentActionsContext } from "sanity";
import { profile } from "./schema-types/documents/profile";
import { siteSettings } from "./schema-types/documents/site-settings";

export const SINGLETONS = [profile.name, siteSettings.name];

const DELETE_ACTION: DocumentActionComponent["action"] = "delete";

export function hideDeleteOnSingletons(
  actions: DocumentActionComponent[],
  context: DocumentActionsContext,
): DocumentActionComponent[] {
  if (context.singleton === undefined) {
    return actions;
  }
  return actions.filter(({ action }) => action !== DELETE_ACTION);
}
