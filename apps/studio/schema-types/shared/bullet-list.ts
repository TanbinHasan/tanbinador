import {
  defineArrayMember,
  defineField,
  type FieldDefinition,
  type FieldDefinitionBase,
} from "sanity";
import { MAX_BULLETS } from "./constants";

export function bulletListField({
  name,
  description,
  group,
}: Readonly<
  { name: string; description: string } & Pick<FieldDefinitionBase, "group">
>): FieldDefinition<"array"> {
  return defineField({
    name,
    type: "array",
    description,
    group,
    of: [
      defineArrayMember({
        type: "string",
        validation: (rule) => rule.required(),
      }),
    ],
    validation: (rule) => rule.required().min(1).max(MAX_BULLETS),
  });
}
