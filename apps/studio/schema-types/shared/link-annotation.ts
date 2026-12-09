import { LinkIcon } from "@sanity/icons/Link";
import { defineArrayMember, defineField } from "sanity";
import { HTTPS_ONLY } from "./constants";

export const linkAnnotation = defineArrayMember({
  name: "link",
  title: "Link",
  type: "object",
  icon: LinkIcon,
  fields: [
    defineField({
      name: "href",
      title: "URL",
      type: "url",
      validation: (rule) => rule.required().uri(HTTPS_ONLY),
    }),
  ],
});
