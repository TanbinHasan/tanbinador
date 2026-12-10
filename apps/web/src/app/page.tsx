import { ProfileHero } from "@/features/profile/hero/profile-hero";
import { assertPublished } from "@/sanity/assert-published";
import { sanityFetch } from "@/sanity/live";
import { navigationQuery } from "@/sanity/queries/navigation";
import { profileHeroQuery } from "@/sanity/queries/profile";
import { visibleNavItems } from "@/shared/lib/navigation";

export default async function HomePage() {
  const [{ data: profile }, { data: sections }] = await Promise.all([
    sanityFetch({
      query: profileHeroQuery,
      perspective: "published",
      stega: false,
    }),
    sanityFetch({
      query: navigationQuery,
      perspective: "published",
      stega: false,
    }),
  ]);
  assertPublished(profile, "profile");
  return <ProfileHero {...profile} links={visibleNavItems(sections)} />;
}
