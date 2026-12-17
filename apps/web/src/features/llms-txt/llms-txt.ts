import { assertPublished } from "@/sanity/assert-published";
import { sanityFetch } from "@/sanity/live";
import { llmsTxtQuery } from "@/sanity/queries/llms-txt";
import { navigationQuery } from "@/sanity/queries/navigation";
import { siteMetadataQuery } from "@/sanity/queries/site";
import type { LlmsTxtQueryResult, NavigationQueryResult } from "@/sanity/types";
import { absoluteUrl } from "@/shared/lib/absolute-url";
import { hasEntries } from "@/shared/lib/entries";
import { siteDescription, siteTitle } from "@/shared/lib/metadata";
import { type NavItem, visibleNavItems } from "@/shared/lib/navigation";
import { routes } from "@/shared/lib/routes";

type LinkEntry = NavItem & Readonly<{ notes?: string }>;

type LinkSection = Readonly<{
  heading: string;
  entries: readonly LinkEntry[];
}>;

const HOME: NavItem = { label: "Home", href: routes.home };

const WHITESPACE_RUN = /\s+/g;

const LINK_TEXT_SYNTAX = /[\\[\]]/g;

function singleLine(text: string): string {
  return text.replaceAll(WHITESPACE_RUN, " ").trim();
}

function linkText(text: string): string {
  return singleLine(text).replaceAll(LINK_TEXT_SYNTAX, "\\$&");
}

function linkEntry({ label, href, notes }: LinkEntry): string {
  const link = `- [${linkText(label)}](${absoluteUrl(href)})`;
  return notes === undefined ? link : `${link}: ${singleLine(notes)}`;
}

function linkSection({ heading, entries }: LinkSection): string {
  return `## ${heading}\n\n${entries.map(linkEntry).join("\n")}`;
}

function projectEntry({
  title,
  slug,
  summary,
}: LlmsTxtQueryResult["projects"][number]): LinkEntry {
  return { label: title, href: routes.project(slug), notes: summary };
}

function postEntry({
  title,
  slug,
  excerpt,
}: LlmsTxtQueryResult["posts"][number]): LinkEntry {
  return { label: title, href: routes.post(slug), notes: excerpt };
}

function linkSections(
  sections: NavigationQueryResult,
  { projects, posts }: LlmsTxtQueryResult,
): readonly LinkSection[] {
  return [
    { heading: "Pages", entries: [HOME, ...visibleNavItems(sections)] },
    { heading: "Projects", entries: projects.map(projectEntry) },
    { heading: "Blog posts", entries: posts.map(postEntry) },
  ];
}

export async function llmsTxt(): Promise<string> {
  const [
    {
      data: { profile, seo },
    },
    { data: sections },
    { data: content },
  ] = await Promise.all([
    sanityFetch({
      query: siteMetadataQuery,
      perspective: "published",
      stega: false,
    }),
    sanityFetch({
      query: navigationQuery,
      perspective: "published",
      stega: false,
    }),
    sanityFetch({
      query: llmsTxtQuery,
      perspective: "published",
      stega: false,
    }),
  ]);
  assertPublished(profile, "profile");
  const blocks = [
    `# ${singleLine(siteTitle({ ...profile, seo }))}`,
    `> ${singleLine(siteDescription({ ...profile, seo }))}`,
    ...linkSections(sections, content)
      .filter(({ entries }) => hasEntries(entries))
      .map(linkSection),
  ];
  return `${blocks.join("\n\n")}\n`;
}
