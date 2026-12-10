import { ComposeIcon } from "@sanity/icons/Compose";
import {
  defineField,
  defineType,
  type PreviewValue,
  type SortOrdering,
} from "sanity";
import { richText } from "../objects/rich-text";
import { seo } from "../objects/seo";
import { SUMMARY_MAX_LENGTH } from "../shared/constants";
import { coverImageField } from "../shared/cover-image-field";
import { slugField } from "../shared/slug-field";
import { project } from "./project";

const GROUP = {
  identity: "identity",
  body: "body",
  seo: "seo",
} as const;

export const POST_NEWEST_FIRST = {
  title: "Published, newest first",
  name: "publishedAtDesc",
  by: [{ field: "publishedAt", direction: "desc" }],
} satisfies SortOrdering;

interface PostPreview {
  title?: string;
  publishedAt?: string;
  media?: PreviewValue["media"];
}

export const post = defineType({
  name: "post",
  title: "Post",
  type: "document",
  icon: ComposeIcon,
  orderings: [POST_NEWEST_FIRST],
  groups: [
    { name: GROUP.identity, title: "Identity", default: true },
    { name: GROUP.body, title: "Body" },
    { name: GROUP.seo, title: "SEO" },
  ],
  fields: [
    defineField({
      name: "title",
      type: "string",
      group: GROUP.identity,
      validation: (rule) => rule.required(),
    }),
    slugField({ group: GROUP.identity }),
    defineField({
      name: "excerpt",
      type: "text",
      rows: 3,
      group: GROUP.identity,
      description: "Shown in post lists; search description when SEO has none.",
      validation: (rule) => rule.required().max(SUMMARY_MAX_LENGTH),
    }),
    coverImageField({ group: GROUP.identity }),
    defineField({
      name: "publishedAt",
      title: "Published at",
      type: "datetime",
      group: GROUP.identity,
      description: "Shown on the post; sets blog order (newest first).",
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "project",
      type: "reference",
      to: [{ type: project.name }],
      weak: true,
      group: GROUP.identity,
      description: "Optional. Makes this post a note on that project.",
    }),
    defineField({
      name: GROUP.body,
      type: richText.name,
      group: GROUP.body,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: seo.name,
      title: "SEO",
      type: seo.name,
      group: GROUP.seo,
      description:
        "Optional. Falls back to title, excerpt, and cover image (then site default).",
    }),
  ],
  preview: {
    select: { title: "title", publishedAt: "publishedAt", media: "coverImage" },
    prepare({ title, publishedAt, media }: PostPreview) {
      return {
        title,
        subtitle: publishedAt
          ? new Date(publishedAt).toLocaleDateString()
          : undefined,
        media,
      };
    },
  },
});
