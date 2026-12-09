import { TagsIcon } from "@sanity/icons/Tags";
import { defineField, defineType } from "sanity";
import { tagListField } from "../shared/tag-list";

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
    tagListField({ name: "skills" }),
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
