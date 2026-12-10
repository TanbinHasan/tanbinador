import Link from "next/link";
import { Suspense } from "react";

import { Container } from "@/shared/components/layout/container";
import {
  type NavItem,
  NavLinks,
} from "@/shared/components/layout/header/nav-links";
import { SiteNav } from "@/shared/components/layout/header/site-nav";
import { routes } from "@/shared/lib/routes";

const NAV_ITEMS: readonly NavItem[] = [
  { label: "Projects", href: routes.projects },
  { label: "Blog", href: routes.blog },
  { label: "Resume", href: routes.resume },
  { label: "Contact", href: routes.contact },
];

export function SiteHeader({ name }: Readonly<{ name: string }>) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:outline-2 focus:outline-ring"
      >
        Skip to content
      </a>
      <header>
        <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5">
          <Link
            href={routes.home}
            className="rounded-sm text-sm font-light tracking-[0.25em] uppercase [text-shadow:0_0_0.6em_var(--color-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            {name}
          </Link>
          <nav aria-label="Main">
            {/* usePathname suspends on routes with unknown dynamic params (Cache Components). */}
            <Suspense fallback={<NavLinks items={NAV_ITEMS} />}>
              <SiteNav items={NAV_ITEMS} />
            </Suspense>
          </nav>
        </Container>
      </header>
    </>
  );
}
