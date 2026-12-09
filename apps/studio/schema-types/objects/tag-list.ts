import { TagsIcon } from "@sanity/icons/Tags";
import { defineArrayMember, defineType } from "sanity";

export const tagList = defineType({
  name: "tagList",
  title: "Tag list",
  type: "array",
  icon: TagsIcon,
  of: [defineArrayMember({ type: "string" })],
  options: { layout: "tags" },
  validation: (rule) => rule.required().min(1).unique(),
});
