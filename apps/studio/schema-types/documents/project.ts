import { CubeIcon } from "@sanity/icons/Cube";
import { defineField, defineType } from "sanity";
import { ProjectSlugInput } from "../../components/project-slug-input";
import { bulletListField } from "../shared/bullet-list";
import {
  SLUG_FORMAT_MESSAGE,
  SLUG_PATTERN,
  SUMMARY_MAX_LENGTH,
} from "../shared/constants";
import { dateRangeFields } from "../shared/date-range";
import { tagListField } from "../shared/tag-list";

const GROUP = {
  identity: "identity",
  context: "context",
} as const;

const PROJECT_KINDS = [
  { title: "Professional", value: "professional" },
  { title: "Personal", value: "personal" },
  { title: "Open source", value: "openSource" },
];

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  icon: CubeIcon,
  groups: [
    { name: GROUP.identity, title: "Identity", default: true },
    { name: GROUP.context, title: "Context" },
  ],
  fields: [
    defineField({
      name: "title",
      type: "string",
      group: GROUP.identity,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      group: GROUP.identity,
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
      name: "kind",
      type: "string",
      group: GROUP.identity,
      options: { layout: "radio", list: PROJECT_KINDS },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "summary",
      type: "text",
      rows: 3,
      group: GROUP.identity,
      validation: (rule) => rule.required().max(SUMMARY_MAX_LENGTH),
    }),
    defineField({
      name: "role",
      type: "string",
      group: GROUP.context,
      description: "Your role, e.g. Backend developer.",
      validation: (rule) => rule.required(),
    }),
    bulletListField({
      name: "responsibilities",
      description: "What you owned, one item each.",
      group: GROUP.context,
    }),
    defineField({
      name: "collaborators",
      type: "string",
      group: GROUP.context,
      description:
        "e.g. Solo, or Team of 4 (2 backend, 1 frontend, 1 designer).",
      validation: (rule) => rule.required(),
    }),
    ...dateRangeFields({ group: GROUP.context }),
    tagListField({
      name: "stack",
      description: "Technologies used, e.g. NestJS, PostgreSQL, AWS.",
      group: GROUP.context,
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "summary" },
  },
});
