import { ProfileHero } from "@/features/profile/hero/profile-hero";
import { assertPublished } from "@/sanity/assert-published";
import { sanityFetch } from "@/sanity/live";
import { profileHeroQuery } from "@/sanity/queries/profile";

export default async function HomePage() {
  const { data: profile } = await sanityFetch({
    query: profileHeroQuery,
    perspective: "published",
    stega: false,
  });
  assertPublished(profile, "profile");
  return <ProfileHero {...profile} />;
}
