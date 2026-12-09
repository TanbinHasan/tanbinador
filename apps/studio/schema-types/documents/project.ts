import { CubeIcon } from "@sanity/icons/Cube";
import { defineField, defineType } from "sanity";
import { ProjectSlugInput } from "../../components/project-slug-input";
import {
  SLUG_FORMAT_MESSAGE,
  SLUG_PATTERN,
  SUMMARY_MAX_LENGTH,
} from "../shared/constants";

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
          if (!value?.current || SLUG_PATTERN.test(value.current)) {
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
