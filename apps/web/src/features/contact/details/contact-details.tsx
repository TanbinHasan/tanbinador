import { Mail } from "lucide-react";

import type { ContactQueryResult } from "@/sanity/types";
import { NewTabLink } from "@/shared/components/content/external-link";
import { Button } from "@/shared/components/ui/button";

export function ContactDetails({
  email,
  location,
  socialLinks,
}: Readonly<NonNullable<ContactQueryResult>>) {
  return (
    <>
      {location ? (
        <p className="mt-2 text-muted-foreground">Based in {location}</p>
      ) : null}
      <ul className="mt-8 flex flex-wrap gap-3">
        <li>
          <Button asChild>
            <a href={`mailto:${email}`}>
              <Mail />
              {email}
            </a>
          </Button>
        </li>
        {socialLinks?.map(({ _key, label, url }) => (
          <li key={_key}>
            <Button asChild variant="outline">
              <NewTabLink href={url}>{label}</NewTabLink>
            </Button>
          </li>
        ))}
      </ul>
    </>
  );
}
