import {
  type InferComponents,
  type InferStrictComponents,
  type InferValue,
  PortableText,
  type PortableTextComponentProps,
  stegaClean,
  toPlainText,
} from "next-sanity";

import type { PostQueryResult, ProjectQueryResult } from "@/sanity/types";
import { ExternalLink } from "@/shared/components/content/external-link";
import { ImageBlock } from "@/shared/components/content/image-block";
import {
  AnchoredHeading,
  type HeadingLevel,
} from "@/shared/components/rich-text/anchored-heading";
import { CalloutBlock } from "@/shared/components/rich-text/callout-block";
import { CodeBlock } from "@/shared/components/rich-text/code-block";
import { headingAnchors } from "@/shared/components/rich-text/heading-anchors";

export type RichTextValue = InferValue<PostQueryResult | ProjectQueryResult>;

type TopHeadingLevel = 2 | 3;

type TextBlock = Extract<RichTextValue[number], { _type: "block" }>;

const BLOCK_TYPES = {
  callout: ({ value }) => (
    <CalloutBlock tone={stegaClean(value.tone)} text={value.text} />
  ),
  code: ({ value }) => (
    <CodeBlock
      code={stegaClean(value.code)}
      filename={value.filename}
      language={stegaClean(value.language)}
      highlightedLines={value.highlightedLines}
    />
  ),
  imageWithAlt: ({ value }) => <ImageBlock image={value} />,
} satisfies InferStrictComponents<RichTextValue>["types"];

function headingComponent(
  level: HeadingLevel,
  anchors: ReadonlyMap<string, string>,
) {
  return function Heading({
    value,
    children,
  }: PortableTextComponentProps<TextBlock>) {
    return (
      <AnchoredHeading
        level={level}
        id={anchors.get(value._key) ?? value._key}
        label={toPlainText([value])}
      >
        {children}
      </AnchoredHeading>
    );
  };
}

export function RichText({
  value,
  topHeadingLevel = 2,
  anchorPrefix = "",
}: Readonly<{
  value: RichTextValue;
  topHeadingLevel?: TopHeadingLevel;
  anchorPrefix?: string;
}>) {
  const anchors = headingAnchors(value, anchorPrefix);
  const components = {
    block: {
      normal: ({ children }) => <p>{children}</p>,
      h2: headingComponent(topHeadingLevel, anchors),
      h3: headingComponent(topHeadingLevel === 2 ? 3 : 4, anchors),
    },
    list: {
      bullet: ({ children }) => (
        <ul className="list-disc space-y-1.5 pl-5 marker:text-primary">
          {children}
        </ul>
      ),
      number: ({ children }) => (
        <ol className="list-decimal space-y-1.5 pl-5 marker:text-primary">
          {children}
        </ol>
      ),
    },
    marks: {
      code: ({ children }) => (
        <code className="rounded-sm bg-muted px-1.5 py-0.5 font-mono text-sm">
          {children}
        </code>
      ),
      link: ({ value: link, children }) => (
        <ExternalLink href={link?.href ?? null}>{children}</ExternalLink>
      ),
    },
    types: BLOCK_TYPES,
  } satisfies InferComponents<RichTextValue>;
  return (
    <div className="space-y-4 leading-relaxed">
      <PortableText value={value} components={components} />
    </div>
  );
}
