import { TagsIcon } from "@sanity/icons/Tags";
import { defineArrayMember, defineField, defineType } from "sanity";

interface SkillGroupPreview {
  label?: string;
  skills?: string[];
}

export const skillGroup = defineType({
  name: "skillGroup",
  title: "Skill group",
  type: "object",
  icon: TagsIcon,
  fields: [
    defineField({
      name: "label",
      type: "string",
      description: "e.g. Languages, AI/ML, Cloud & DevOps",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "skills",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
      validation: (rule) => rule.required().min(1).unique(),
    }),
  ],
  preview: {
    select: { label: "label", skills: "skills" },
    prepare({ label, skills }: SkillGroupPreview) {
      return {
        title: label,
        subtitle: skills?.join(", "),
      };
    },
  },
});
