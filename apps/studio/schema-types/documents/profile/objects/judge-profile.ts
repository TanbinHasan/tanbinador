import { CodeIcon } from "@sanity/icons/Code";
import { defineField, defineType } from "sanity";
import { HTTPS_ONLY } from "../../../shared/https-url";
import { joinSubtitle } from "../../../shared/subtitle";

interface JudgeProfilePreview {
  handle?: string;
  platform?: string;
  title?: string;
}

export const judgeProfile = defineType({
  name: "judgeProfile",
  title: "Judge profile",
  type: "object",
  icon: CodeIcon,
  fields: [
    defineField({
      name: "platform",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "handle",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "maxRating",
      title: "Peak rating",
      type: "number",
    }),
    defineField({
      name: "title",
      title: "Platform title",
      type: "string",
    }),
    defineField({
      name: "url",
      title: "Profile URL",
      type: "url",
      validation: (rule) => rule.uri(HTTPS_ONLY),
    }),
  ],
  preview: {
    select: { handle: "handle", platform: "platform", title: "title" },
    prepare({ handle, platform, title }: JudgeProfilePreview) {
      return { title: handle, subtitle: joinSubtitle([platform, title]) };
    },
  },
});
