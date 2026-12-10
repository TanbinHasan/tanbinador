"use client";

import { usePathname } from "next/navigation";

import {
  type NavItem,
  NavLinks,
} from "@/shared/components/layout/header/nav-links";

export function SiteNav({ items }: Readonly<{ items: readonly NavItem[] }>) {
  return <NavLinks items={items} pathname={usePathname()} />;
}
