import type {
  BlogPosting,
  CreativeWork,
  Person,
  ProfilePage,
  WithContext,
} from "schema-dts";

import type { PersonQueryResult } from "@/sanity/types";
import { absoluteUrl } from "@/shared/lib/absolute-url";
import { routes } from "@/shared/lib/routes";

type Work = Readonly<{
  path: string;
  title: string;
  description: string;
  image: string | undefined;
  author: string | null;
}>;

type Article = Work &
  Readonly<{
    publishedAt: string;
    updatedAt: string;
  }>;

const SCHEMA_CONTEXT = "https://schema.org";

function authorPerson(name: string | null): Person | undefined {
  if (name === null) {
    return undefined;
  }
  return { "@type": "Person", name, url: absoluteUrl(routes.home) };
}

export function profilePageJsonLd({
  name,
  role,
  statement,
  email,
  sameAs,
  _updatedAt,
}: NonNullable<PersonQueryResult>): WithContext<ProfilePage> {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "ProfilePage",
    dateModified: _updatedAt,
    mainEntity: {
      "@type": "Person",
      name,
      jobTitle: role,
      description: statement,
      email,
      url: absoluteUrl(routes.home),
      sameAs: sameAs ?? undefined,
    },
  };
}

export function blogPostingJsonLd({
  path,
  title,
  description,
  image,
  author,
  publishedAt,
  updatedAt,
}: Article): WithContext<BlogPosting> {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "BlogPosting",
    headline: title,
    description,
    url: absoluteUrl(path),
    image,
    datePublished: publishedAt,
    dateModified: updatedAt,
    author: authorPerson(author),
  };
}

export function creativeWorkJsonLd({
  path,
  title,
  description,
  image,
  author,
}: Work): WithContext<CreativeWork> {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "CreativeWork",
    name: title,
    description,
    url: absoluteUrl(path),
    image,
    creator: authorPerson(author),
  };
}
