import { BookIcon } from "@sanity/icons/Book";
import { defineField, defineType } from "sanity";

const ONGOING_LABEL = "Present";

interface EducationEntryPreview {
  degree?: string;
  institution?: string;
  start?: string;
  end?: string;
}

function formatYearRange(start: string, end: string | undefined): string {
  const startYear = new Date(start).getUTCFullYear();
  const endYear = end ? new Date(end).getUTCFullYear() : ONGOING_LABEL;
  return `${startYear}-${endYear}`;
}

export const educationEntry = defineType({
  name: "educationEntry",
  title: "Education entry",
  type: "object",
  icon: BookIcon,
  fields: [
    defineField({
      name: "institution",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "degree",
      type: "string",
      validation: (rule) => rule.required(),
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
      name: "grade",
      type: "string",
      description: "e.g. CGPA 3.49 / 4.00",
    }),
  ],
  preview: {
    select: {
      degree: "degree",
      institution: "institution",
      start: "start",
      end: "end",
    },
    prepare({ degree, institution, start, end }: EducationEntryPreview) {
      const yearRange = start ? formatYearRange(start, end) : undefined;
      return {
        title: degree,
        subtitle: [institution, yearRange].filter(Boolean).join(", "),
      };
    },
  },
});
