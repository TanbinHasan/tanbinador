function required(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(
      `Missing environment variable ${name}. Copy .env.example to .env.local and fill it in.`,
    );
  }
  return value;
}

// Literal `process.env.X` reads only: the Studio bundler replaces these at build time.
export const projectId = required(
  "SANITY_STUDIO_PROJECT_ID",
  process.env.SANITY_STUDIO_PROJECT_ID,
);
export const dataset = required(
  "SANITY_STUDIO_DATASET",
  process.env.SANITY_STUDIO_DATASET,
);
export const previewOrigin = required(
  "SANITY_STUDIO_PREVIEW_ORIGIN",
  process.env.SANITY_STUDIO_PREVIEW_ORIGIN,
);
