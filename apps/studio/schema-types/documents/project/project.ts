import { CubeIcon } from "@sanity/icons/Cube";
import { defineField, defineType } from "sanity";
import { ProjectSlugInput } from "../../../components/project-slug-input";
import {
  publishedSlugField,
  readPublishedSlug,
  validatePublishedSlug,
} from "./slug-lock";

const SUMMARY_MAX_LENGTH = 300;
const PROJECT_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  icon: CubeIcon,
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title" },
      description: "Used in the project URL. Locks after first publication.",
      readOnly: ({ document }) =>
        document !== undefined && readPublishedSlug(document) !== undefined,
      components: { input: ProjectSlugInput },
      validation: (rule) =>
        rule.required().custom((value, context) => {
          if (!value?.current) {
            return true;
          }
          if (!PROJECT_SLUG_PATTERN.test(value.current)) {
            return "Use lowercase letters, digits, and single hyphens.";
          }
          return validatePublishedSlug(value.current, context);
        }),
    }),
    defineField({
      name: "summary",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required().max(SUMMARY_MAX_LENGTH),
    }),
    publishedSlugField,
  ],
  preview: {
    select: { title: "title", subtitle: "summary" },
  },
});
