import "server-only";

import { toJsxRuntime } from "hast-util-to-jsx-runtime";
import { type ComponentProps, Fragment } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import {
  type BundledLanguage,
  bundledLanguages,
  codeToHast,
  type ShikiTransformer,
} from "shiki";

import type { Code } from "@/sanity/types";

const THEME = "houston";
const PLAIN_TEXT = "text";
const LINE_CLASS = "min-h-lh border-l-2 px-4";
const HIGHLIGHTED_LINE_CLASS = "border-primary bg-primary/10";
const PLAIN_LINE_CLASS = "border-transparent";

function isBundledLanguage(language: string): language is BundledLanguage {
  return Object.hasOwn(bundledLanguages, language);
}

function lineLayout(highlightedLines: readonly number[]): ShikiTransformer {
  const highlightedSet = new Set(highlightedLines);
  return {
    code(node) {
      this.addClassToHast(node, "grid");
    },
    line(node, line) {
      this.addClassToHast(node, LINE_CLASS);
      this.addClassToHast(
        node,
        highlightedSet.has(line) ? HIGHLIGHTED_LINE_CLASS : PLAIN_LINE_CLASS,
      );
    },
  };
}

function CodePre(props: Readonly<ComponentProps<"pre">>) {
  return (
    <pre
      {...props}
      className="overflow-x-auto rounded-lg border py-4 font-mono text-sm leading-normal"
    />
  );
}

export async function CodeBlock({
  code,
  filename,
  language,
  highlightedLines = [],
}: Readonly<
  Pick<Code, "code" | "filename" | "language" | "highlightedLines">
>) {
  "use cache";
  if (!code) {
    return null;
  }
  const highlighted = await codeToHast(code, {
    lang: language && isBundledLanguage(language) ? language : PLAIN_TEXT,
    theme: THEME,
    transformers: [lineLayout(highlightedLines)],
  });
  return (
    <figure className="space-y-2">
      {filename ? (
        <figcaption className="font-mono text-sm text-muted-foreground">
          {filename}
        </figcaption>
      ) : null}
      {toJsxRuntime(highlighted, {
        Fragment,
        jsx,
        jsxs,
        components: { pre: CodePre },
      })}
    </figure>
  );
}
