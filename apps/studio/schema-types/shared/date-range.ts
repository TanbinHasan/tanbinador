import {
  defineField,
  type FieldDefinition,
  type FieldDefinitionBase,
} from "sanity";
import { ONGOING_LABEL } from "./constants";

export function dateRangeFields({
  group,
}: Readonly<
  Pick<FieldDefinitionBase, "group">
> = {}): FieldDefinition<"date">[] {
  return [
    defineField({
      name: "start",
      type: "date",
      group,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "end",
      type: "date",
      group,
      description: "Leave empty while ongoing.",
      validation: (rule) =>
        rule
          .min(rule.valueOfField("start"))
          .error("End must not be before start."),
    }),
  ];
}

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
