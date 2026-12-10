import Link from "next/link";

export type NavItem = Readonly<{ label: string; href: string }>;

function isCurrentSection(href: string, pathname: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function NavLinks({
  items,
  pathname,
}: Readonly<{ items: readonly NavItem[]; pathname?: string }>) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-1">
      {items.map(({ label, href }) => (
        <li key={href}>
          <Link
            href={href}
            aria-current={
              pathname && isCurrentSection(href, pathname) ? "page" : undefined
            }
            className="inline-block rounded-sm py-1 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring aria-[current=page]:text-foreground motion-reduce:transition-none"
          >
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
