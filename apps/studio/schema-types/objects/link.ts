import { LinkIcon } from "@sanity/icons/Link";
import { defineField, defineType } from "sanity";
import { HTTPS_ONLY } from "../shared/https-url";

export const link = defineType({
  name: "link",
  title: "Link",
  type: "object",
  icon: LinkIcon,
  fields: [
    defineField({
      name: "label",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "url",
      title: "URL",
      type: "url",
      validation: (rule) => rule.required().uri(HTTPS_ONLY),
    }),
  ],
  preview: {
    select: { title: "label", subtitle: "url" },
  },
});
