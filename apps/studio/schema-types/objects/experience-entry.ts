import { CaseIcon } from "@sanity/icons/Case";
import { defineField, defineType } from "sanity";
import { dateRangeFields, formatYearRange } from "../shared/date-range";
import { joinSubtitle } from "../shared/subtitle";
import { bulletList } from "./bullet-list";

interface ExperienceEntryPreview {
  role?: string;
  organization?: string;
  start?: string;
  end?: string;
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
    ...dateRangeFields(),
    defineField({
      name: "highlights",
      type: bulletList.name,
      description: "Resume bullets, one achievement each.",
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
      return {
        title: role,
        subtitle: joinSubtitle([organization, formatYearRange(start, end)]),
      };
    },
  },
});
