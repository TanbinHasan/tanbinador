import type { ProfileHeroQueryResult } from "@/sanity/types";
import { Container } from "@/shared/components/layout/container";

export function ProfileHero({
  name,
  role,
  statement,
}: Readonly<NonNullable<ProfileHeroQueryResult>>) {
  return (
    <Container className="py-20 sm:py-32">
      <h1 className="text-4xl font-extralight tracking-[0.15em] text-balance uppercase text-glow sm:text-6xl">
        {name}
      </h1>
      <p className="mt-6 text-lg text-primary sm:text-xl">{role}</p>
      <p className="mt-4 max-w-prose text-muted-foreground">{statement}</p>
    </Container>
  );
}
