import { defineCliConfig } from "sanity/cli";
import { dataset } from "./dataset";
import { projectId } from "./env";

export default defineCliConfig({
  api: {
    projectId,
    dataset,
  },
  deployment: {
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: false,
  },
  schemaExtraction: {
    enforceRequiredFields: true,
  },
  typegen: {
    path: "../web/src/**/*.{ts,tsx}",
    generates: "../web/src/sanity/types.ts",
    formatGeneratedCode: true,
  },
});
