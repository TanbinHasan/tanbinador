import { CubeIcon } from "@sanity/icons/Cube";
import { defineField, defineType } from "sanity";
import { ProjectSlugInput } from "../../components/project-slug-input";

const SUMMARY_MAX_LENGTH = 300;
const PROJECT_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SLUG_FORMAT_MESSAGE =
  "Use lowercase letters, digits, and single hyphens.";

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
      components: { input: ProjectSlugInput },
      validation: (rule) =>
        rule.required().custom((value) => {
          if (!value?.current || PROJECT_SLUG_PATTERN.test(value.current)) {
            return true;
          }
          return SLUG_FORMAT_MESSAGE;
        }),
    }),
    defineField({
      name: "summary",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required().max(SUMMARY_MAX_LENGTH),
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "summary" },
  },
});
