import { defineArrayMember, defineField, type FieldDefinition } from "sanity";
import { MAX_BULLETS } from "./constants";

export function bulletListField({
  name,
  description,
}: Readonly<{ name: string; description: string }>): FieldDefinition<"array"> {
  return defineField({
    name,
    type: "array",
    description,
    of: [
      defineArrayMember({
        type: "string",
        validation: (rule) => rule.required(),
      }),
    ],
    validation: (rule) => rule.required().min(1).max(MAX_BULLETS),
  });
}
