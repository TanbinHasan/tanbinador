import type { NavigationQueryResult } from "@/sanity/types";
import { routes } from "@/shared/lib/routes";

export type NavItem = Readonly<{ label: string; href: string }>;

type SectionItem = NavItem &
  Readonly<{ section?: keyof NavigationQueryResult }>;

const NAV_ITEMS: readonly SectionItem[] = [
  { label: "Projects", href: routes.projects, section: "projects" },
  { label: "Blog", href: routes.blog, section: "blog" },
  { label: "Resume", href: routes.resume, section: "resume" },
  { label: "Contact", href: routes.contact },
];

export function visibleNavItems(
  sections: NavigationQueryResult,
): readonly NavItem[] {
  return NAV_ITEMS.filter(({ section }) => !section || sections[section]);
}
