import { InfoOutlineIcon } from "@sanity/icons/InfoOutline";
import { defineField, defineType } from "sanity";

const CALLOUT_TONES = [
  { title: "Note", value: "note" },
  { title: "Tip", value: "tip" },
  { title: "Warning", value: "warning" },
];

export const callout = defineType({
  name: "callout",
  title: "Callout",
  type: "object",
  icon: InfoOutlineIcon,
  fields: [
    defineField({
      name: "tone",
      type: "string",
      options: {
        layout: "radio",
        direction: "horizontal",
        list: CALLOUT_TONES,
      },
      initialValue: "note",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "text",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: "text", subtitle: "tone" },
  },
});
