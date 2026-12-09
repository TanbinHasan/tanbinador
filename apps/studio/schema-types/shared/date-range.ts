import { defineField } from "sanity";

const ONGOING_LABEL = "Present";

export const dateRangeFields = [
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
];

export function formatYearRange(
  start?: string,
  end?: string,
): string | undefined {
  if (!start) {
    return undefined;
  }
  const startYear = new Date(start).getUTCFullYear();
  const endYear = end ? new Date(end).getUTCFullYear() : ONGOING_LABEL;
  return `${startYear}-${endYear}`;
}
