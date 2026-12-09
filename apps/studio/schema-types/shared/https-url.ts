import type { UriValidationOptions } from "sanity";

export const HTTPS_ONLY = {
  scheme: ["https"],
} satisfies UriValidationOptions;
