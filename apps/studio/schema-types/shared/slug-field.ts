import {
  defineField,
  type FieldDefinition,
  type FieldDefinitionBase,
} from "sanity";
import { LockedSlugInput } from "../../components/locked-slug-input";
import { SLUG_FORMAT_MESSAGE, SLUG_PATTERN } from "./constants";

export function slugField({
  group,
}: Readonly<Pick<FieldDefinitionBase, "group">> = {}): FieldDefinition<"slug"> {
  return defineField({
    name: "slug",
    type: "slug",
    group,
    options: { source: "title" },
    description: "Used in the page URL. Locks after first publication.",
    components: { input: LockedSlugInput },
    validation: (rule) =>
      rule.required().custom((value) => {
        if (!value?.current || SLUG_PATTERN.test(value.current)) {
          return true;
        }
        return SLUG_FORMAT_MESSAGE;
      }),
  });
}
