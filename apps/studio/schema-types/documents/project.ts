import { CubeIcon } from "@sanity/icons/Cube";
import {
  orderRankField,
  orderRankOrdering,
} from "@sanity/orderable-document-list";
import {
  defineArrayMember,
  defineField,
  defineType,
  type FieldDefinition,
} from "sanity";
import { ProjectSlugInput } from "../../components/project-slug-input";
import { bulletList } from "../objects/bullet-list";
import { imageWithAlt } from "../objects/image-with-alt";
import { link } from "../objects/link";
import { richText } from "../objects/rich-text";
import { seo } from "../objects/seo";
import { tagList } from "../objects/tag-list";
import { video } from "../objects/video";
import {
  CASE_STUDY_SECTION_MAX_LENGTH,
  SLUG_FORMAT_MESSAGE,
  SLUG_PATTERN,
  SUMMARY_MAX_LENGTH,
} from "../shared/constants";
import { dateRangeFields } from "../shared/date-range";

const PROJECT_TYPE = "project";

const GROUP = {
  identity: "identity",
  context: "context",
  caseStudy: "caseStudy",
  media: "media",
  body: "body",
  seo: "seo",
} as const;

const PROJECT_KINDS = [
  { title: "Professional", value: "professional" },
  { title: "Personal", value: "personal" },
  { title: "Open source", value: "openSource" },
];

function caseStudySection({
  name,
  title,
  description,
}: Readonly<{
  name: string;
  title: string;
  description: string;
}>): FieldDefinition<"text"> {
  return defineField({
    name,
    title,
    type: "text",
    rows: 4,
    group: GROUP.caseStudy,
    description,
    validation: (rule) => rule.required().max(CASE_STUDY_SECTION_MAX_LENGTH),
  });
}

export const project = defineType({
  name: PROJECT_TYPE,
  title: "Project",
  type: "document",
  icon: CubeIcon,
  orderings: [orderRankOrdering],
  groups: [
    { name: GROUP.identity, title: "Identity", default: true },
    { name: GROUP.context, title: "Context" },
    { name: GROUP.caseStudy, title: "Case study" },
    { name: GROUP.media, title: "Media" },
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
    defineField({
      name: "slug",
      type: "slug",
      group: GROUP.identity,
      options: { source: "title" },
      description: "Used in the project URL. Locks after first publication.",
      components: { input: ProjectSlugInput },
      validation: (rule) =>
        rule.required().custom((value) => {
          if (!value?.current || SLUG_PATTERN.test(value.current)) {
            return true;
          }
          return SLUG_FORMAT_MESSAGE;
        }),
    }),
    defineField({
      name: "kind",
      type: "string",
      group: GROUP.identity,
      options: { layout: "radio", list: PROJECT_KINDS },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "summary",
      type: "text",
      rows: 3,
      group: GROUP.identity,
      validation: (rule) => rule.required().max(SUMMARY_MAX_LENGTH),
    }),
    defineField({
      name: "coverImage",
      title: "Cover image",
      type: imageWithAlt.name,
      group: GROUP.identity,
      description:
        "Shown on project cards; sharing image when SEO has none. Optional.",
    }),
    defineField({
      name: "links",
      type: "array",
      group: GROUP.identity,
      description: "e.g. Live site, Source code. Optional.",
      of: [defineArrayMember({ type: link.name })],
    }),
    defineField({
      name: "role",
      type: "string",
      group: GROUP.context,
      description: "Your role, e.g. Backend developer.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "responsibilities",
      type: bulletList.name,
      group: GROUP.context,
      description: "What you owned, one item each.",
    }),
    defineField({
      name: "collaborators",
      type: "string",
      group: GROUP.context,
      description:
        "e.g. Solo, or Team of 4 (2 backend, 1 frontend, 1 designer).",
      validation: (rule) => rule.required(),
    }),
    ...dateRangeFields({ group: GROUP.context }),
    defineField({
      name: "stack",
      type: tagList.name,
      group: GROUP.context,
      description: "Technologies used, e.g. NestJS, PostgreSQL, AWS.",
    }),
    caseStudySection({
      name: "problem",
      title: "Problem",
      description: "What was broken or missing, and for whom.",
    }),
    caseStudySection({
      name: "decision",
      title: "Decision",
      description: "What you chose and why.",
    }),
    caseStudySection({
      name: "tradeoff",
      title: "Trade-off",
      description: "What you gave up or risked.",
    }),
    caseStudySection({
      name: "outcome",
      title: "Outcome",
      description: "The result. Real numbers only.",
    }),
    defineField({
      name: GROUP.media,
      type: "array",
      group: GROUP.media,
      of: [
        defineArrayMember({ type: imageWithAlt.name }),
        defineArrayMember({ type: video.name }),
      ],
      options: { layout: "grid" },
    }),
    defineField({
      name: GROUP.body,
      type: richText.name,
      group: GROUP.body,
      description: "Optional deep dive beyond the case study.",
    }),
    defineField({
      name: seo.name,
      title: "SEO",
      type: seo.name,
      group: GROUP.seo,
      description:
        "Optional. Falls back to title, summary, and cover image (then site default).",
    }),
    orderRankField({ type: PROJECT_TYPE, newItemPosition: "before" }),
  ],
  preview: {
    select: { title: "title", subtitle: "summary", media: "coverImage" },
  },
});
