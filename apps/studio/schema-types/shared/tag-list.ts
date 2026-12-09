import { defineArrayMember, defineField, type FieldDefinition } from "sanity";

export function tagListField({
  name,
  description,
}: Readonly<{ name: string; description?: string }>): FieldDefinition<"array"> {
  return defineField({
    name,
    type: "array",
    description,
    of: [defineArrayMember({ type: "string" })],
    options: { layout: "tags" },
    validation: (rule) => rule.required().min(1).unique(),
  });
}
