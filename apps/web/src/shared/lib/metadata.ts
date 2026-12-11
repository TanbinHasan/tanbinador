import type { Metadata } from "next";

import { type SanityImageValue, sharingImage } from "@/sanity/image";
import type { SiteMetadataQueryResult } from "@/sanity/types";
import { env } from "@/shared/lib/env";

type SeoFields = NonNullable<SiteMetadataQueryResult["seo"]>;

type Profile = Readonly<{ name: string; role: string }>;

type SiteMetadata = Profile &
  Readonly<{
    statement: string;
    seo: SeoFields | null;
  }>;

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

export function buildSiteMetadata({
  name,
  role,
  statement,
  seo,
}: SiteMetadata): Metadata {
  return {
    metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
    title: {
      default: seo?.title ?? profileTitle({ name, role }),
      template: `%s${TITLE_SEPARATOR}${name}`,
    },
    description: seo?.description ?? statement,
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
  const pageImage = sharingImage(seo?.image) ?? sharingImage(image);
  // A present key, even undefined, replaces the inherited value (title, description, the default sharing image).
  return {
    ...(pageTitle === undefined ? {} : { title: pageTitle }),
    ...(pageDescription === undefined ? {} : { description: pageDescription }),
    ...(pageImage === null ? {} : { openGraph: { images: [pageImage] } }),
    alternates: { canonical: path },
  };
}
