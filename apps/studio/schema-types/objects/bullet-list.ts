import { UlistIcon } from "@sanity/icons/Ulist";
import { defineArrayMember, defineType } from "sanity";
import { MAX_BULLETS } from "../shared/constants";

export const bulletList = defineType({
  name: "bulletList",
  title: "Bullet list",
  type: "array",
  icon: UlistIcon,
  of: [
    defineArrayMember({
      type: "string",
      validation: (rule) => rule.required(),
    }),
  ],
  validation: (rule) => rule.required().min(1).max(MAX_BULLETS),
});
