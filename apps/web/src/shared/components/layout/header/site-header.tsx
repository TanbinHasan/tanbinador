import Link from "next/link";
import { Suspense } from "react";

import { Container } from "@/shared/components/layout/container";
import { NavLinks } from "@/shared/components/layout/header/nav-links";
import { SiteNav } from "@/shared/components/layout/header/site-nav";
import type { NavItem } from "@/shared/lib/navigation";
import { routes } from "@/shared/lib/routes";

export function SiteHeader({
  name,
  navItems,
}: Readonly<{ name: string; navItems: readonly NavItem[] }>) {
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
            className="rounded-sm text-sm font-light tracking-[0.25em] uppercase text-glow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            {name}
          </Link>
          <nav aria-label="Main" className="print:hidden">
            {/* usePathname suspends on routes with unknown dynamic params (Cache Components). */}
            <Suspense fallback={<NavLinks items={navItems} />}>
              <SiteNav items={navItems} />
            </Suspense>
          </nav>
        </Container>
      </header>
    </>
  );
}
