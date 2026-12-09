import { PlayIcon } from "@sanity/icons/Play";
import { defineField, defineType } from "sanity";
import { HTTPS_ONLY } from "../shared/constants";

export const video = defineType({
  name: "video",
  title: "Video",
  type: "object",
  icon: PlayIcon,
  fields: [
    defineField({
      name: "url",
      title: "URL",
      type: "url",
      description: "Any video link: YouTube, Vimeo, or a direct MP4/WebM file.",
      validation: (rule) => rule.required().uri(HTTPS_ONLY),
    }),
    defineField({
      name: "title",
      type: "string",
      description: "Names the player for screen readers.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "transcript",
      type: "text",
      rows: 8,
      description: "Full spoken content as text.",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "url" },
  },
});
