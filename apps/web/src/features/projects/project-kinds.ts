import type { Project } from "@/sanity/types";

export const PROJECT_KIND_LABELS: Readonly<Record<Project["kind"], string>> = {
  professional: "Professional",
  personal: "Personal",
  openSource: "Open source",
};
