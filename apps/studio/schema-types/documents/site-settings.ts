import { CogIcon } from "@sanity/icons/Cog";
import { defineField, defineType } from "sanity";
import { seo } from "../objects/seo";

const SITE_SETTINGS_TITLE = "Site Settings";

export const siteSettings = defineType({
  name: "siteSettings",
  title: SITE_SETTINGS_TITLE,
  type: "document",
  icon: CogIcon,
  fields: [
    defineField({
      name: seo.name,
      title: "Default SEO",
      type: seo.name,
    }),
  ],
  preview: {
    select: { subtitle: "seo.title" },
    prepare({ subtitle }: { subtitle?: string }) {
      return { title: SITE_SETTINGS_TITLE, subtitle };
    },
  },
});
