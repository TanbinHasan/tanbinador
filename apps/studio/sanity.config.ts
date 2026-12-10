import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { codeInput } from "@sanity/code-input";
import { visionTool } from "@sanity/vision";
import { dataset, projectId } from "./env";
import { schemaTypes } from "./schema-types";
import { hideDeleteOnSingletons, SINGLETONS } from "./singletons";
import { structure } from "./structure";

export default defineConfig({
  name: "default",
  title: "tanbinador",

  projectId,
  dataset,

  plugins: [structureTool({ structure }), codeInput(), visionTool()],

  schema: {
    types: schemaTypes,
  },

  document: {
    singletons: SINGLETONS,
    actions: hideDeleteOnSingletons,
  },
});
