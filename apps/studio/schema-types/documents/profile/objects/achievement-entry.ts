import { StarIcon } from "@sanity/icons/Star";
import { defineField, defineType } from "sanity";
import { HTTPS_ONLY } from "../../../shared/https-url";
import { joinSubtitle } from "../../../shared/subtitle";

interface AchievementEntryPreview {
  title?: string;
  event?: string;
  date?: string;
}

export const achievementEntry = defineType({
  name: "achievementEntry",
  title: "Achievement entry",
  type: "object",
  icon: StarIcon,
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "event",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "date",
      type: "date",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "proofUrl",
      title: "Proof URL",
      type: "url",
      validation: (rule) => rule.uri(HTTPS_ONLY),
    }),
  ],
  preview: {
    select: { title: "title", event: "event", date: "date" },
    prepare({ title, event, date }: AchievementEntryPreview) {
      return { title, subtitle: joinSubtitle([event, date]) };
    },
  },
});
