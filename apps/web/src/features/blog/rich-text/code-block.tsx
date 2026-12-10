import type { Code } from "@/sanity/types";

export function CodeBlock({
  code,
  filename,
}: Readonly<Pick<Code, "code" | "filename">>) {
  if (!code) {
    return null;
  }
  return (
    <figure className="space-y-2">
      {filename ? (
        <figcaption className="font-mono text-sm text-muted-foreground">
          {filename}
        </figcaption>
      ) : null}
      <pre
        tabIndex={0}
        className="overflow-x-auto rounded-lg border bg-muted p-4 font-mono text-sm leading-normal"
      >
        <code>{code}</code>
      </pre>
    </figure>
  );
}
