import Link from "next/link";

import type { HomeProfileQueryResult } from "@/sanity/types";
import { Container } from "@/shared/components/layout/container";
import { Button } from "@/shared/components/ui/button";
import type { NavItem } from "@/shared/lib/navigation";

export function ProfileHero({
  name,
  role,
  statement,
  links,
}: Readonly<
  Pick<NonNullable<HomeProfileQueryResult>, "name" | "role" | "statement"> & {
    links: readonly NavItem[];
  }
>) {
  return (
    <Container className="py-20 sm:py-32">
      <h1 className="text-4xl font-extralight tracking-[0.15em] text-balance uppercase text-glow sm:text-6xl">
        {name}
      </h1>
      <p className="mt-6 text-lg text-primary sm:text-xl">{role}</p>
      <p className="mt-4 max-w-prose text-muted-foreground">{statement}</p>
      <ul className="mt-8 flex flex-wrap gap-3">
        {links.map(({ label, href }) => (
          <li key={href}>
            <Button asChild variant="outline">
              <Link href={href}>{label}</Link>
            </Button>
          </li>
        ))}
      </ul>
    </Container>
  );
}
