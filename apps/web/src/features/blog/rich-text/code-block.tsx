import "server-only";

import { toJsxRuntime } from "hast-util-to-jsx-runtime";
import { type ComponentProps, Fragment } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import { type BundledLanguage, bundledLanguages, codeToHast } from "shiki";

import type { Code } from "@/sanity/types";

const THEME = "houston";
const PLAIN_TEXT = "text";

function isBundledLanguage(language: string): language is BundledLanguage {
  return Object.hasOwn(bundledLanguages, language);
}

function CodePre(props: Readonly<ComponentProps<"pre">>) {
  return (
    <pre
      {...props}
      className="overflow-x-auto rounded-lg border p-4 font-mono text-sm leading-normal"
    />
  );
}

export async function CodeBlock({
  code,
  filename,
  language,
}: Readonly<Pick<Code, "code" | "filename" | "language">>) {
  "use cache";
  if (!code) {
    return null;
  }
  const highlighted = await codeToHast(code, {
    lang: language && isBundledLanguage(language) ? language : PLAIN_TEXT,
    theme: THEME,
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
