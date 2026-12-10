import type { UriValidationOptions } from "sanity";

// Text lengths
export const ROLE_MAX_LENGTH = 60;
export const STATEMENT_MAX_LENGTH = 160;
export const SUMMARY_MAX_LENGTH = 300;
export const CASE_STUDY_SECTION_MAX_LENGTH = 600;
export const SEO_TITLE_MAX_LENGTH = 60;
export const SEO_DESCRIPTION_MAX_LENGTH = 160;

// List sizes
export const MAX_BULLETS = 5;

// Formats
export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const SLUG_FORMAT_MESSAGE =
  "Use lowercase letters, digits, and single hyphens.";
export const HTTPS_ONLY = {
  scheme: ["https"],
} satisfies UriValidationOptions;

// Labels
export const ONGOING_LABEL = "Present";

// Code block language for no highlighting (Shiki's `text`); the rest come from Shiki
export const PLAIN_TEXT_LANGUAGE = { title: "Plain text", value: "text" };
