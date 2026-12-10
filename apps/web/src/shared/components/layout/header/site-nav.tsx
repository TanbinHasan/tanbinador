"use client";

import { usePathname } from "next/navigation";

import { NavLinks } from "@/shared/components/layout/header/nav-links";
import type { NavItem } from "@/shared/lib/navigation";

export function SiteNav({ items }: Readonly<{ items: readonly NavItem[] }>) {
  return <NavLinks items={items} pathname={usePathname()} />;
}
