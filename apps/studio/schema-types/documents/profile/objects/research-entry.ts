import { DocumentTextIcon } from "@sanity/icons/DocumentText";
import { defineField, defineType } from "sanity";
import { dateRangeFields, formatYearRange } from "../../../shared/date-range";
import { HTTPS_ONLY } from "../../../shared/https-url";
import { joinSubtitle } from "../../../shared/subtitle";

const SUMMARY_MAX_LENGTH = 300;

const RESEARCH_KINDS = [
  { title: "Thesis", value: "thesis" },
  { title: "Paper", value: "paper" },
  { title: "Preprint", value: "preprint" },
];

interface ResearchEntryPreview {
  title?: string;
  kind?: string;
  institution?: string;
  start?: string;
  end?: string;
}

export const researchEntry = defineType({
  name: "researchEntry",
  title: "Research entry",
  type: "object",
  icon: DocumentTextIcon,
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "kind",
      type: "string",
      options: { layout: "radio", list: RESEARCH_KINDS },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "institution",
      type: "string",
    }),
    ...dateRangeFields,
    defineField({
      name: "summary",
      type: "text",
      rows: 3,
      validation: (rule) => rule.max(SUMMARY_MAX_LENGTH),
    }),
    defineField({
      name: "proofUrl",
      title: "Proof URL",
      type: "url",
      description: "e.g. the report PDF or the publication page.",
      validation: (rule) => rule.uri(HTTPS_ONLY),
    }),
  ],
  preview: {
    select: {
      title: "title",
      kind: "kind",
      institution: "institution",
      start: "start",
      end: "end",
    },
    prepare({ title, kind, institution, start, end }: ResearchEntryPreview) {
      const kindTitle = RESEARCH_KINDS.find(
        ({ value }) => value === kind,
      )?.title;

      return {
        title,
        subtitle: joinSubtitle([
          kindTitle,
          institution,
          formatYearRange(start, end),
        ]),
      };
    },
  },
});
