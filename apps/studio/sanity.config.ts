import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { dataset, projectId } from "./env";
import { schemaTypes } from "./schema-types";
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
    actions: hideActionsOnSingletons,
  },
});
