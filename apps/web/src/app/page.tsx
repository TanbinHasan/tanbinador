import Link from "next/link";

import { LatestPosts } from "@/features/blog/latest/latest-posts";
import { ContactDetails } from "@/features/contact/details/contact-details";
import { ExperienceSummary } from "@/features/profile/experience/experience-summary";
import { ProfileHero } from "@/features/profile/hero/profile-hero";
import { ProfileJsonLd } from "@/features/profile/structured-data/profile-json-ld";
import { assertPublished } from "@/sanity/assert-published";
import { previewOptions, sanityFetch } from "@/sanity/live";
import { navigationQuery } from "@/sanity/queries/navigation";
import { latestPostsQuery } from "@/sanity/queries/posts";
import { homeProfileQuery } from "@/sanity/queries/profile";
import { Container } from "@/shared/components/layout/container";
import { EntriesSection, Section } from "@/shared/components/layout/section";
import { Button } from "@/shared/components/ui/button";
import { buildMetadata } from "@/shared/lib/metadata";
import { visibleNavItems } from "@/shared/lib/navigation";
import { routes } from "@/shared/lib/routes";

const LATEST_POSTS_LIMIT = 3;

export const metadata = buildMetadata({ path: routes.home });

export default async function HomePage() {
  const preview = await previewOptions();
  const [{ data: profile }, { data: sections }, { data: latestPosts }] =
    await Promise.all([
      sanityFetch({
        query: homeProfileQuery,
        ...preview,
      }),
      sanityFetch({
        query: navigationQuery,
        ...preview,
      }),
      sanityFetch({
        query: latestPostsQuery,
        params: { limit: LATEST_POSTS_LIMIT },
        ...preview,
      }),
    ]);
  assertPublished(profile, "profile");
  const { name, role, statement, experience, ...contact } = profile;
  return (
    <>
      <ProfileJsonLd preview={preview} />
      <ProfileHero
        name={name}
        role={role}
        statement={statement}
        links={visibleNavItems(sections)}
      />
      <Container className="pb-16">
        <EntriesSection
          id="experience"
          title="Experience"
          entries={experience}
          list={ExperienceSummary}
        />
        <EntriesSection
          id="latest-posts"
          title="Latest posts"
          entries={latestPosts}
          list={LatestPosts}
        />
        <Section id="contact" title="Contact">
          <ContactDetails {...contact} />
          <Button asChild variant="outline" className="mt-6">
            <Link href={routes.contact}>Send a message</Link>
          </Button>
        </Section>
      </Container>
    </>
  );
}
