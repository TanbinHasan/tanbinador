import {
  defineField,
  type FieldDefinition,
  type FieldDefinitionBase,
} from "sanity";
import { imageWithAlt } from "../objects/image-with-alt";

export function coverImageField({
  group,
}: Readonly<Pick<FieldDefinitionBase, "group">> = {}): FieldDefinition {
  return defineField({
    name: "coverImage",
    title: "Cover image",
    type: imageWithAlt.name,
    group,
    description:
      "Optional. Shown on cards and as the sharing image when SEO has none.",
  });
}
