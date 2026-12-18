import { defineConfig } from "sanity";
import { presentationTool } from "sanity/presentation";
import { structureTool } from "sanity/structure";
import { codeInput } from "@sanity/code-input";
import { visionTool } from "@sanity/vision";
import { dataset } from "./dataset";
import { previewOrigin, projectId } from "./env";
import { presentationResolve } from "./presentation";
import { schemaTypes } from "./schema-types";
import { hideDeleteOnSingletons, SINGLETONS } from "./singletons";
import { structure } from "./structure";

export default defineConfig({
  name: "default",
  title: "tanbinador",

  projectId,
  dataset,

  plugins: [
    structureTool({ structure }),
    presentationTool({
      previewUrl: {
        initial: previewOrigin,
        previewMode: { enable: "/api/draft-mode/enable", shareAccess: false },
      },
      resolve: presentationResolve,
    }),
    codeInput(),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },

  document: {
    singletons: SINGLETONS,
    actions: hideDeleteOnSingletons,
  },
});
