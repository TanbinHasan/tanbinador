import { type StegaBranded, stegaClean } from "next-sanity";

import type { Project } from "@/sanity/types";

type ProjectKind = Project["kind"];

const PROJECT_KIND_LABELS: Readonly<Record<ProjectKind, string>> = {
  professional: "Professional",
  personal: "Personal",
  openSource: "Open source",
};

export function projectKindLabel(
  kind: ProjectKind | StegaBranded<ProjectKind>,
): string {
  return PROJECT_KIND_LABELS[stegaClean(kind)];
}
