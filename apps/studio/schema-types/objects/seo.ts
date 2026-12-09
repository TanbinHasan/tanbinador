import { SearchIcon } from "@sanity/icons/Search";
import { defineField, defineType } from "sanity";
import { imageWithAlt } from "./image-with-alt";

const RECOMMENDED_TITLE_LENGTH = 60;
const RECOMMENDED_DESCRIPTION_LENGTH = 160;

export const seo = defineType({
  name: "seo",
  title: "SEO",
  type: "object",
  icon: SearchIcon,
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.max(RECOMMENDED_TITLE_LENGTH).warning(),
    }),
    defineField({
      name: "description",
      type: "text",
      rows: 3,
      validation: (rule) => rule.max(RECOMMENDED_DESCRIPTION_LENGTH).warning(),
    }),
    defineField({
      name: "image",
      title: "Social sharing image",
      type: imageWithAlt.name,
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "description", media: "image" },
  },
});
