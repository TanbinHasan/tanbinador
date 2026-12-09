import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { dataset, projectId } from "./env";
import { projectDocumentActions } from "./features/project/publish-action";
import { schemaTypes } from "./schema-types";
import { project } from "./schema-types/documents/project";
import { hideActionsOnSingletons, SINGLETONS } from "./singletons";

export default defineConfig({
  name: "default",
  title: "tanbinador",

  projectId,
  dataset,

  plugins: [structureTool(), visionTool()],

  schema: {
    types: schemaTypes,
  },

  document: {
    singletons: SINGLETONS,
    actions(actions, context) {
      const availableActions = hideActionsOnSingletons(actions, context);
      return context.schemaType === project.name
        ? projectDocumentActions(availableActions)
        : availableActions;
    },
  },
});
