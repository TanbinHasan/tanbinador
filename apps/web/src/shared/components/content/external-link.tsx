import type { ComponentProps, ReactNode } from "react";

export function NewTabLink({
  children,
  ...props
}: Readonly<ComponentProps<"a">>) {
  return (
    <a {...props} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function ExternalLink({
  href,
  children,
}: Readonly<{ href: string | null; children: ReactNode }>) {
  if (!href) {
    return children;
  }
  return (
    <>
      <NewTabLink
        href={href}
        className="rounded-sm underline decoration-primary/50 underline-offset-4 transition-colors hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-reduce:transition-none"
      >
        {children}
      </NewTabLink>
      <span className="hidden print:inline">
        {` (${href.replace(/^https?:\/\//, "")})`}
      </span>
    </>
  );
}
