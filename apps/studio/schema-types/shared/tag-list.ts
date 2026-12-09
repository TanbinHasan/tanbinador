import {
  defineArrayMember,
  defineField,
  type FieldDefinition,
  type FieldDefinitionBase,
} from "sanity";

export function tagListField({
  name,
  description,
  group,
}: Readonly<
  { name: string; description?: string } & Pick<FieldDefinitionBase, "group">
>): FieldDefinition<"array"> {
  return defineField({
    name,
    type: "array",
    description,
    group,
    of: [defineArrayMember({ type: "string" })],
    options: { layout: "tags" },
    validation: (rule) => rule.required().min(1).unique(),
  });
}
