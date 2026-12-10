import { cn } from "cn";
import { Hash } from "lucide-react";
import type { ReactNode } from "react";

export type HeadingLevel = 2 | 3 | 4;

const LEVEL_STYLES: Readonly<Record<HeadingLevel, string>> = {
  2: "pt-6 text-xl font-semibold tracking-tight",
  3: "pt-4 text-lg font-medium",
  4: "pt-2 font-medium",
};

export function AnchoredHeading({
  level,
  id,
  label,
  children,
}: Readonly<{
  level: HeadingLevel;
  id: string;
  label: string;
  children: ReactNode;
}>) {
  const Heading = `h${level}` as const;
  return (
    <div className={cn("group flex items-center gap-2", LEVEL_STYLES[level])}>
      <Heading id={id} className="scroll-mt-8">
        {children}
      </Heading>
      <a
        href={`#${id}`}
        aria-label={`Link to section: ${label}`}
        className="inline-flex size-6 shrink-0 items-center justify-center rounded-sm text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 hover:text-foreground focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none"
      >
        <Hash className="size-4" aria-hidden />
      </a>
    </div>
  );
}
