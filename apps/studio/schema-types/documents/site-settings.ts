import { CogIcon } from "@sanity/icons/Cog";
import { defineField, defineType } from "sanity";
import { seo } from "../objects/seo";
import { project } from "./project";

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
    defineField({
      name: "featuredProject",
      type: "reference",
      to: [{ type: project.name }],
      weak: true,
      description: "The home page shows this project when it is published.",
    }),
  ],
  preview: {
    select: { subtitle: "seo.title" },
    prepare({ subtitle }: { subtitle?: string }) {
      return { title: SITE_SETTINGS_TITLE, subtitle };
    },
  },
});
