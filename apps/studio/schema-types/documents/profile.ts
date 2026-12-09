import { LinkIcon } from "@sanity/icons/Link";
import { UserIcon } from "@sanity/icons/User";
import { defineArrayMember, defineField, defineType } from "sanity";

const ROLE_MAX_LENGTH = 60;
const STATEMENT_MAX_LENGTH = 160;

export const profile = defineType({
  name: "profile",
  title: "Profile",
  type: "document",
  icon: UserIcon,
  fields: [
    defineField({
      name: "name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "role",
      type: "string",
      description: "Headline, e.g. “AI Engineer · Backend & Cloud”.",
      validation: (rule) => rule.required().max(ROLE_MAX_LENGTH),
    }),
    defineField({
      name: "statement",
      type: "text",
      rows: 2,
      description: "One-line pitch on the first screen.",
      validation: (rule) => rule.required().max(STATEMENT_MAX_LENGTH),
    }),
    defineField({
      name: "bio",
      type: "array",
      of: [
        defineArrayMember({
          type: "block",
          styles: [{ title: "Normal", value: "normal" }],
          lists: [],
          marks: {
            decorators: [],
            annotations: [
              defineArrayMember({
                name: "link",
                title: "Link",
                type: "object",
                icon: LinkIcon,
                fields: [
                  defineField({
                    name: "href",
                    title: "URL",
                    type: "url",
                    validation: (rule) =>
                      rule.required().uri({ scheme: ["https"] }),
                  }),
                ],
              }),
            ],
          },
        }),
      ],
    }),
    defineField({
      name: "email",
      type: "string",
      description: "Shown publicly.",
      validation: (rule) => rule.required().email(),
    }),
    defineField({
      name: "location",
      type: "string",
    }),
    defineField({
      name: "socialLinks",
      type: "array",
      of: [defineArrayMember({ type: "link" })],
    }),
    defineField({
      name: "resumeFile",
      title: "Résumé (PDF)",
      type: "file",
      options: { accept: "application/pdf" },
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "role" },
  },
});
