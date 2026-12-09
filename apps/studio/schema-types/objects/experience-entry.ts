import { CaseIcon } from "@sanity/icons/Case";
import { defineArrayMember, defineField, defineType } from "sanity";

const MAX_HIGHLIGHTS = 5;
const ONGOING_LABEL = "Present";

interface ExperienceEntryPreview {
  role?: string;
  organization?: string;
  start?: string;
  end?: string;
}

function formatYearRange(start: string, end: string | undefined): string {
  const startYear = new Date(start).getUTCFullYear();
  const endYear = end ? new Date(end).getUTCFullYear() : ONGOING_LABEL;
  return `${startYear}-${endYear}`;
}

export const experienceEntry = defineType({
  name: "experienceEntry",
  title: "Experience entry",
  type: "object",
  icon: CaseIcon,
  fields: [
    defineField({
      name: "role",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "organization",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "location",
      type: "string",
      description: "e.g. London, UK (Remote).",
    }),
    defineField({
      name: "start",
      type: "date",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "end",
      type: "date",
      description: "Leave empty while ongoing.",
      validation: (rule) =>
        rule
          .min(rule.valueOfField("start"))
          .error("End must not be before start."),
    }),
    defineField({
      name: "highlights",
      type: "array",
      description: "Resume bullets, one achievement each.",
      of: [
        defineArrayMember({
          type: "string",
          validation: (rule) => rule.required(),
        }),
      ],
      validation: (rule) => rule.required().min(1).max(MAX_HIGHLIGHTS),
    }),
  ],
  preview: {
    select: {
      role: "role",
      organization: "organization",
      start: "start",
      end: "end",
    },
    prepare({ role, organization, start, end }: ExperienceEntryPreview) {
      const yearRange = start ? formatYearRange(start, end) : undefined;
      return {
        title: role,
        subtitle: [organization, yearRange].filter(Boolean).join(", "),
      };
    },
  },
});
