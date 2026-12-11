import { assertPublished } from "@/sanity/assert-published";
import { type PreviewOptions, sanityFetch } from "@/sanity/live";
import { personQuery } from "@/sanity/queries/profile";
import { JsonLd } from "@/shared/components/seo/json-ld";
import { profilePageJsonLd } from "@/shared/lib/json-ld";

export async function ProfileJsonLd({
  preview,
}: Readonly<{ preview: PreviewOptions }>) {
  const { data: person } = await sanityFetch({
    query: personQuery,
    ...preview,
  });
  assertPublished(person, "profile");
  return <JsonLd data={profilePageJsonLd(person)} />;
}
