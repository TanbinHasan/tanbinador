import { BookIcon } from "@sanity/icons/Book";
import { defineField, defineType } from "sanity";
import { dateRangeFields, formatYearRange } from "../../../shared/date-range";
import { joinSubtitle } from "../../../shared/subtitle";

interface EducationEntryPreview {
  degree?: string;
  institution?: string;
  start?: string;
  end?: string;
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
    ...dateRangeFields,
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
      return {
        title: degree,
        subtitle: joinSubtitle([institution, formatYearRange(start, end)]),
      };
    },
  },
});
