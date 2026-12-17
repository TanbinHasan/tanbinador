import type { Metadata } from "next";

import { type SanityImageValue, sharingImage } from "@/sanity/image";
import type { SiteMetadataQueryResult } from "@/sanity/types";
import { env } from "@/shared/lib/env";
import { routes } from "@/shared/lib/routes";

type SeoFields = NonNullable<SiteMetadataQueryResult["seo"]>;

type Profile = Readonly<{ name: string; role: string }>;

type SiteDescription = Readonly<{
  statement: string;
  seo: SeoFields | null;
}>;

type SiteTitle = Profile & Pick<SiteDescription, "seo">;

type SiteMetadata = Profile & SiteDescription;

type PageMetadata = Readonly<{
  path: string;
  title?: string;
  description?: string;
  image?: SanityImageValue | null;
  seo?: SeoFields | null;
}>;

const TITLE_SEPARATOR = " - ";

export function profileTitle({ name, role }: Profile): string {
  return `${name}${TITLE_SEPARATOR}${role}`;
}

export function titleWithName({
  title,
  name,
}: Readonly<{ title: string; name: string }>): string {
  return `${title}${TITLE_SEPARATOR}${name}`;
}

export function siteTitle({ name, role, seo }: SiteTitle): string {
  return seo?.title ?? profileTitle({ name, role });
}

export function siteDescription({ statement, seo }: SiteDescription): string {
  return seo?.description ?? statement;
}

export function buildSiteMetadata({
  name,
  role,
  statement,
  seo,
}: SiteMetadata): Metadata {
  return {
    metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
    title: {
      default: siteTitle({ name, role, seo }),
      template: titleWithName({ title: "%s", name }),
    },
    description: siteDescription({ statement, seo }),
  };
}

export function buildMetadata({
  path,
  title,
  description,
  image,
  seo,
}: PageMetadata): Metadata {
  const pageTitle = seo?.title ?? title;
  const pageDescription = seo?.description ?? description;
  const pageImage = sharingImage(seo?.image, image);
  // A present key, even undefined, replaces the inherited value (title, description, the default sharing image).
  return {
    ...(pageTitle === undefined ? {} : { title: pageTitle }),
    ...(pageDescription === undefined ? {} : { description: pageDescription }),
    ...(pageImage === null ? {} : { openGraph: { images: [pageImage] } }),
    alternates: {
      canonical: path,
      types: { "application/rss+xml": routes.feed },
    },
  };
}
