import { SearchIcon } from "@sanity/icons/Search";
import { defineField, defineType } from "sanity";
import {
  SEO_DESCRIPTION_MAX_LENGTH,
  SEO_TITLE_MAX_LENGTH,
} from "../shared/constants";
import { imageWithAlt } from "./image-with-alt";

export const seo = defineType({
  name: "seo",
  title: "SEO",
  type: "object",
  icon: SearchIcon,
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.max(SEO_TITLE_MAX_LENGTH).warning(),
    }),
    defineField({
      name: "description",
      type: "text",
      rows: 3,
      validation: (rule) => rule.max(SEO_DESCRIPTION_MAX_LENGTH).warning(),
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
