import type { Metadata } from "next";

import type { SiteMetadataQueryResult } from "@/sanity/types";
import { env } from "@/shared/lib/env";

type SeoFields = NonNullable<SiteMetadataQueryResult["seo"]>;

type SiteMetadata = Readonly<{
  name: string;
  role: string;
  statement: string;
  seo: SeoFields | null;
}>;

type PageMetadata = Readonly<{
  path: string;
  title?: string;
  description?: string;
  seo?: SeoFields | null;
}>;

const TITLE_SEPARATOR = " - ";

export function buildSiteMetadata({
  name,
  role,
  statement,
  seo,
}: SiteMetadata): Metadata {
  return {
    metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
    title: {
      default: seo?.title ?? `${name}${TITLE_SEPARATOR}${role}`,
      template: `%s${TITLE_SEPARATOR}${name}`,
    },
    description: seo?.description ?? statement,
  };
}

export function buildMetadata({
  path,
  title,
  description,
  seo,
}: PageMetadata): Metadata {
  const pageTitle = seo?.title ?? title;
  const pageDescription = seo?.description ?? description;
  // Next replaces the layout default with null when a key is present, even as undefined.
  return {
    ...(pageTitle === undefined ? {} : { title: pageTitle }),
    ...(pageDescription === undefined ? {} : { description: pageDescription }),
    alternates: { canonical: path },
  };
}
