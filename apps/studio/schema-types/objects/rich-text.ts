import { codeTypeName } from "@sanity/code-input";
import { BlockContentIcon } from "@sanity/icons/BlockContent";
import { defineArrayMember, defineType } from "sanity";
import { bundledLanguagesInfo } from "shiki/langs";
import { PLAIN_TEXT_LANGUAGE } from "../shared/constants";
import { linkAnnotation } from "../shared/link-annotation";
import { callout } from "./callout";
import { imageWithAlt } from "./image-with-alt";

const CODE_LANGUAGES = [
  PLAIN_TEXT_LANGUAGE,
  ...bundledLanguagesInfo.map(({ id, name }) => ({ title: name, value: id })),
];

export const richText = defineType({
  name: "richText",
  title: "Rich text",
  type: "array",
  icon: BlockContentIcon,
  of: [
    defineArrayMember({
      type: "block",
      styles: [
        { title: "Normal", value: "normal" },
        { title: "Heading 2", value: "h2" },
        { title: "Heading 3", value: "h3" },
      ],
      lists: [
        { title: "Bullet", value: "bullet" },
        { title: "Numbered", value: "number" },
      ],
      marks: {
        decorators: [
          { title: "Bold", value: "strong" },
          { title: "Italic", value: "em" },
          { title: "Code", value: "code" },
        ],
        annotations: [linkAnnotation],
      },
    }),
    defineArrayMember({ type: imageWithAlt.name }),
    defineArrayMember({
      type: codeTypeName,
      options: { withFilename: true, languageAlternatives: CODE_LANGUAGES },
    }),
    defineArrayMember({ type: callout.name }),
  ],
});
