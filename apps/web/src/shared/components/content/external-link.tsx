import type { ReactNode } from "react";

export function ExternalLink({
  href,
  children,
}: Readonly<{ href: string | null; children: ReactNode }>) {
  if (!href) {
    return children;
  }
  return (
    <>
      <a
        href={href}
        className="rounded-sm underline decoration-primary/50 underline-offset-4 transition-colors hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-reduce:transition-none"
      >
        {children}
      </a>
      <span className="hidden print:inline">
        {` (${href.replace(/^https?:\/\//, "")})`}
      </span>
    </>
  );
}
